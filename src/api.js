// Consumo de la API pública de ESPN (NFL). Gratuita y sin llave.
// Pide los datos, convierte el JSON en objetos sencillos y maneja errores.

const BASE = 'https://site.api.espn.com/apis/site/v2/sports/football/nfl';
const TIEMPO_LIMITE_MS = 10000;

// Petición con tiempo límite: si no hay internet o tarda mucho, lanza un error
// en lugar de dejar la app esperando para siempre.
async function pedirJSON(ruta) {
  const control = new AbortController();
  const temporizador = setTimeout(() => control.abort(), TIEMPO_LIMITE_MS);
  try {
    const respuesta = await fetch(`${BASE}${ruta}`, { signal: control.signal });
    if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`);
    return await respuesta.json();
  } catch (e) {
    throw new Error(
      e.name === 'AbortError'
        ? 'La conexión tardó demasiado.'
        : 'No se pudo conectar. Revisa tu conexión a internet.'
    );
  } finally {
    clearTimeout(temporizador);
  }
}

const hex = (c) => (c ? `#${c}` : '#1F4E8C');

// ---------- Equipos ----------
// JSON: sports[0].leagues[0].teams[].team
export async function obtenerEquipos() {
  const datos = await pedirJSON('/teams');
  const lista = datos?.sports?.[0]?.leagues?.[0]?.teams ?? [];
  return lista
    .map(({ team }) => ({
      id: team.id,
      nombre: team.displayName,
      corto: team.shortDisplayName,
      abreviatura: team.abbreviation,
      ciudad: team.location,
      color: hex(team.color),
      colorAlterno: hex(team.alternateColor),
      logo: team.logos?.[0]?.href,
    }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre));
}

// ---------- Detalle de un equipo ----------
// JSON: team.{record, standingSummary, franchise.venue, nextEvent}
export async function obtenerEquipo(id) {
  const { team } = await pedirJSON(`/teams/${id}`);
  const venue = team.franchise?.venue;
  const proximo = team.nextEvent?.[0];
  const registro = team.record?.items ?? [];
  const total = registro.find((r) => r.type === 'total') ?? registro[0];
  return {
    id: team.id,
    nombre: team.displayName,
    abreviatura: team.abbreviation,
    color: hex(team.color),
    logo: team.logos?.[0]?.href,
    record: total?.summary ?? 'Sin datos',
    posicion: traducirPosicion(team.standingSummary),
    estadio: venue?.fullName ?? 'Sin datos',
    ciudad: venue?.address
      ? [venue.address.city, venue.address.state].filter(Boolean).join(', ')
      : team.location,
    techado: venue?.indoor,
    proximoPartido: proximo
      ? { nombre: proximo.shortName ?? proximo.name, fecha: proximo.date }
      : null,
  };
}

// ---------- Partidos de la semana ----------
// JSON: events[].competitions[0].competitors[]
export async function obtenerPartidos() {
  const datos = await pedirJSON('/scoreboard');
  const partidos = (datos.events ?? []).map((ev) => {
    const comp = ev.competitions?.[0];
    const equipo = (lado) => {
      const c = comp?.competitors?.find((x) => x.homeAway === lado);
      return {
        id: c?.team?.id,
        abreviatura: c?.team?.abbreviation,
        nombre: c?.team?.shortDisplayName,
        logo: c?.team?.logo,
        color: hex(c?.team?.color),
        marcador: c?.score,
        ganador: !!c?.winner,
      };
    };
    return {
      id: ev.id,
      fecha: ev.date,
      estado: ev.status?.type?.state, // 'pre' | 'in' | 'post'
      detalle: ev.status?.type?.shortDetail,
      visitante: equipo('away'),
      local: equipo('home'),
    };
  });
  return {
    semana: datos.week?.number,
    temporada: datos.season?.year,
    partidos,
  };
}

// "2nd in NFC East" -> "2° en NFC Este"
function traducirPosicion(texto) {
  if (!texto) return 'Sin datos';
  return texto
    .replace(/(\d+)(st|nd|rd|th)/, '$1°')
    .replace(' in ', ' en ')
    .replace('East', 'Este')
    .replace('West', 'Oeste')
    .replace('North', 'Norte')
    .replace('South', 'Sur');
}

// Fecha ISO -> "Dom 7 dic · 15:25"
export function formatoFechaPartido(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const dias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${dias[d.getDay()]} ${d.getDate()} ${meses[d.getMonth()]} · ${hh}:${mm}`;
}
