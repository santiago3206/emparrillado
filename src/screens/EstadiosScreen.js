// Estadio más cercano — usa el permiso de UBICACIÓN (sesión 7)
// Pide el permiso explicando para qué es. Si se concede, ordena los estadios por distancia.
// Si se niega, la app no se cierra: muestra un mensaje y la lista sin distancias.
import { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  Platform,
  StyleSheet,
} from 'react-native';
import * as Location from 'expo-location';
import { ESTADIOS, distanciaKm, formatoKm } from '../estadios';
import { usePreferencias } from '../PreferenciasContext';
import { COLORES, sombra } from '../tema';

function abrirEnMapa(estadio) {
  const nombre = encodeURIComponent(estadio.nombre);
  const url =
    Platform.OS === 'ios'
      ? `maps:0,0?q=${nombre}@${estadio.lat},${estadio.lon}`
      : `geo:${estadio.lat},${estadio.lon}?q=${estadio.lat},${estadio.lon}(${nombre})`;
  Linking.openURL(url).catch(() =>
    Linking.openURL(
      `https://www.google.com/maps/search/?api=1&query=${estadio.lat},${estadio.lon}`
    )
  );
}

export default function EstadiosScreen() {
  const { favorito } = usePreferencias();
  // estado: 'inicio' | 'buscando' | 'listo' | 'negado' | 'error'
  const [estado, setEstado] = useState('inicio');
  const [puedePreguntar, setPuedePreguntar] = useState(true);
  const [ubicacion, setUbicacion] = useState(null);

  const pedirUbicacion = async () => {
    setEstado('buscando');
    try {
      const permiso = await Location.requestForegroundPermissionsAsync();
      setPuedePreguntar(permiso.canAskAgain);
      if (permiso.status !== 'granted') {
        setEstado('negado');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setUbicacion(pos.coords);
      setEstado('listo');
    } catch {
      setEstado('error');
    }
  };

  const estadios = useMemo(() => {
    if (!ubicacion) return [...ESTADIOS].sort((a, b) => a.nombre.localeCompare(b.nombre));
    return ESTADIOS.map((e) => ({
      ...e,
      km: distanciaKm(ubicacion.latitude, ubicacion.longitude, e.lat, e.lon),
    })).sort((a, b) => a.km - b.km);
  }, [ubicacion]);

  const encabezado = (
    <View>
      {estado !== 'listo' && (
        <View style={styles.aviso}>
          <Text style={styles.avisoTitulo}>📍 Usamos tu ubicación para</Text>
          <Text style={styles.avisoTexto}>
            mostrarte el estadio NFL más cercano y a qué distancia está. Solo se usa mientras la app
            está abierta y no se guarda ni se comparte.
          </Text>
          {estado === 'buscando' ? (
            <ActivityIndicator color={COLORES.azul} style={{ marginTop: 12 }} />
          ) : estado === 'negado' && !puedePreguntar ? (
            <TouchableOpacity style={styles.boton} onPress={() => Linking.openSettings()}>
              <Text style={styles.botonTexto}>Abrir ajustes del teléfono</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.boton} onPress={pedirUbicacion}>
              <Text style={styles.botonTexto}>
                {estado === 'inicio' ? 'Permitir ubicación' : 'Intentar de nuevo'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {estado === 'negado' && (
        <View style={styles.mensajeNegado}>
          <Text style={styles.negadoTexto}>
            🚫 No diste permiso de ubicación. Puedes ver todos los estadios, pero sin distancias.
          </Text>
        </View>
      )}
      {estado === 'error' && (
        <View style={styles.mensajeNegado}>
          <Text style={styles.negadoTexto}>
            ⚠️ No se pudo obtener tu ubicación. Revisa que el GPS esté encendido.
          </Text>
        </View>
      )}

      {estado === 'listo' && estadios[0] && (
        <View style={styles.masCercano}>
          <Text style={styles.masCercanoEtiqueta}>EL MÁS CERCANO A TI</Text>
          <Text style={styles.masCercanoNombre}>{estadios[0].nombre}</Text>
          <Text style={styles.masCercanoSub}>
            {estadios[0].ciudad} · {formatoKm(estadios[0].km)}
          </Text>
          <Text style={styles.coordenadas}>
            Tu ubicación: {ubicacion.latitude.toFixed(4)}, {ubicacion.longitude.toFixed(4)}
          </Text>
        </View>
      )}

      <Text style={styles.seccion}>
        {estado === 'listo' ? 'Estadios por distancia' : 'Todos los estadios'}
      </Text>
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: COLORES.fondo }}
      contentContainerStyle={{ padding: 16 }}
      data={estadios}
      keyExtractor={(e) => e.nombre}
      ListHeaderComponent={encabezado}
      renderItem={({ item }) => {
        const esDeMiEquipo = favorito && item.equipos.includes(favorito.abreviatura);
        return (
          <TouchableOpacity
            style={[styles.fila, esDeMiEquipo && styles.filaFavorito]}
            onPress={() => abrirEnMapa(item)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.sub}>
                {item.ciudad} · {item.equipos.join(' / ')}
                {esDeMiEquipo ? '  ★ Tu equipo' : ''}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              {item.km != null && <Text style={styles.km}>{formatoKm(item.km)}</Text>}
              <Text style={styles.mapa}>Abrir en mapa ›</Text>
            </View>
          </TouchableOpacity>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  aviso: {
    backgroundColor: '#FFF6DD',
    borderWidth: 1.5,
    borderColor: '#F2C94C',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  avisoTitulo: { fontSize: 16, fontWeight: 'bold', color: COLORES.texto },
  avisoTexto: { fontSize: 14, color: '#4A4F60', marginTop: 4, lineHeight: 20 },
  boton: {
    backgroundColor: COLORES.azul,
    borderRadius: 22,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  botonTexto: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  mensajeNegado: { backgroundColor: '#FDECEA', borderRadius: 12, padding: 14, marginBottom: 12 },
  negadoTexto: { color: COLORES.rojo, fontSize: 14, lineHeight: 20 },
  masCercano: { backgroundColor: COLORES.azul, borderRadius: 14, padding: 18, marginBottom: 12 },
  masCercanoEtiqueta: { color: '#C9D6EA', fontSize: 12, fontWeight: 'bold' },
  masCercanoNombre: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: 4 },
  masCercanoSub: { color: '#fff', fontSize: 15, marginTop: 2 },
  coordenadas: { color: '#C9D6EA', fontSize: 12, marginTop: 10 },
  seccion: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORES.gris,
    marginBottom: 8,
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORES.tarjeta,
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    ...sombra,
  },
  filaFavorito: { borderWidth: 2, borderColor: COLORES.amarillo },
  nombre: { fontSize: 15, fontWeight: 'bold', color: COLORES.texto },
  sub: { fontSize: 13, color: COLORES.gris, marginTop: 2 },
  km: { fontSize: 15, fontWeight: 'bold', color: COLORES.azul },
  mapa: { fontSize: 12, color: COLORES.azul, marginTop: 2 },
});
