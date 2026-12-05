# PROPUESTA — Emparrillado 🏈

**Alumno:** Santiago Alberto Gámez Natividad  
**Materia:** Desarrollo de Aplicaciones de Cómputo Móvil — UAdeC  
**Tecnología:** React Native + Expo

## 1. Nombre de la app y problema que resuelve

**Emparrillado** es una app para seguir la NFL en español.

Los aficionados de la NFL en México tienen que brincar entre varias apps y páginas, casi
todas en inglés y llenas de videos y anuncios, solo para saber cómo va su equipo o cuándo juega.
Emparrillado junta en una sola app sencilla los 32 equipos, los partidos de la semana con sus
marcadores y el seguimiento de tu equipo favorito. Tu equipo y los últimos datos se guardan en el
teléfono para consultarlos sin internet, y con tu ubicación te dice cuál es el estadio NFL más
cercano y a qué distancia está, por si quieres planear ir a un partido.

## 2. Usuario objetivo

Aficionados mexicanos de la NFL de 15 a 40 años que siguen a uno o dos equipos y quieren
revisar resultados, calendario y datos de su equipo de forma rápida desde el celular.

## 3. Pantallas

![Diseño de todas las pantallas](docs/disenos/todas.png)

| # | Pantalla | Qué muestra |
|---|----------|-------------|
| 1 | **Partidos de la semana** | Partidos de la semana actual con logos, marcador y estado (final, en vivo o la hora). Indicador de carga y mensaje con botón "Reintentar" si no hay internet. |
| 2 | **Equipos** | Lista de los 32 equipos con logo, nombre y récord, buscador y estrella para marcar el favorito. |
| 3 | **Detalle del equipo** | Logo y colores del equipo, récord, conferencia, estadio, ciudad, próximo partido y último resultado. |
| 4 | **Estadio más cercano** | Pide permiso de ubicación, explica para qué se usa y ordena los estadios NFL por distancia. Botón para abrir cada estadio en el mapa del teléfono. |
| 5 | **Ajustes** | Equipo favorito, tema claro u oscuro, "mostrar mi equipo primero", borrar datos guardados y "Acerca de". |

Estados de carga y sin internet (pantalla de Partidos):

| Cargando | Sin internet |
|---|---|
| <img src="docs/disenos/6-cargando.png" width="220"> | <img src="docs/disenos/7-sin-internet.png" width="220"> |

Ícono propio de la app:

<img src="docs/icono.png" width="120">

Los bocetos iniciales en blanco y negro (wireframes) están en [`docs/bocetos/`](docs/bocetos/).

## 4. API pública y dato que se guarda localmente

**API:** API pública de ESPN para la NFL. Es gratuita, no necesita llave y responde en JSON.

| Uso | Endpoint |
|-----|----------|
| Lista de los 32 equipos (nombre, logo, colores) | `https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams` |
| Detalle de un equipo (récord, estadio, próximo partido) | `https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams/{id}` |
| Partidos de la semana (marcadores y estado) | `https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard` |

**Datos guardados localmente (AsyncStorage):**
- El **equipo favorito** del usuario.
- **Preferencias:** tema claro u oscuro y "mostrar mi equipo primero".
- **Copia de los últimos datos descargados** (equipos y partidos), para mostrarlos si no hay
  internet junto con un aviso de "datos sin conexión".

## 5. Sensor o permiso

**Ubicación (`expo-location`).** En la pantalla "Estadio más cercano" la app:
1. Explica para qué necesita la ubicación y pide el permiso en tiempo de ejecución.
2. Si el usuario **acepta**, obtiene latitud y longitud, calcula la distancia a cada estadio
   y ordena la lista del más cercano al más lejano. Cada estadio se puede abrir en el mapa.
3. Si el usuario **niega** el permiso, la app no se cierra: muestra un mensaje y la lista
   de estadios sin distancias, con un botón para volver a intentarlo.
