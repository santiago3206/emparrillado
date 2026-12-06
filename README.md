<p align="center">
  <img src="docs/icono.png" width="110" alt="Ícono de Emparrillado">
</p>

<h1 align="center">Emparrillado 🏈</h1>
<p align="center"><b>La NFL en español, en una sola app.</b></p>

<p align="center">
  Proyecto final · Desarrollo de Aplicaciones de Cómputo Móvil · UAdeC<br>
  <b>Santiago Alberto Gámez Natividad</b>
</p>

---

## 📌 Descripción

Los aficionados de la NFL en México tienen que brincar entre varias apps y páginas, casi todas en
inglés y llenas de videos y anuncios, solo para saber cómo va su equipo o cuándo juega.

**Emparrillado** junta en una sola app sencilla y en español:

- 🏈 **Partidos de la semana:** marcadores, estado (programado, en vivo o final) y horario.
- 🛡️ **Los 32 equipos:** buscador y detalle de cada equipo (récord, posición, estadio, ciudad y próximo partido).
- ⭐ **Tu equipo favorito:** aparece primero y resaltado en toda la app.
- 📍 **Estadio NFL más cercano:** con tu ubicación calcula la distancia a cada estadio y lo abre en el mapa.
- 📡 **Funciona sin internet:** muestra los últimos datos guardados con un aviso de "Sin conexión".

**Usuario objetivo:** aficionados mexicanos de la NFL de 15 a 40 años que siguen a uno o dos
equipos y quieren revisar resultados rápido desde el celular.

## 🎬 Video demo

▶️ **[Ver video demo en YouTube](https://youtube.com/shorts/cnLeu5LR0Yw)**

## 📲 Descargar

📦 **[Descargar APK para Android](https://github.com/santiago3206/emparrillado/releases/latest)** (sección *Releases*)

## 📸 Capturas

| Partidos | Equipos | Detalle |
|:---:|:---:|:---:|
| <img src="docs/capturas/1-partidos.jpg" width="230"> | <img src="docs/capturas/2-equipos.jpg" width="230"> | <img src="docs/capturas/3-detalle.jpg" width="230"> |
| Marcadores y horarios de la semana | 32 equipos, buscador y favorito ★ | Datos del equipo desde la API |

| Estadio más cercano | Ajustes | Sin conexión |
|:---:|:---:|:---:|
| <img src="docs/capturas/4-estadios.jpg" width="230"> | <img src="docs/capturas/5-ajustes.jpg" width="230"> | <img src="docs/capturas/6-sin-conexion.jpg" width="230"> |
| Permiso de ubicación y distancias | Favorito y preferencias guardadas | Datos guardados cuando no hay internet |

## 🛠️ Tecnologías usadas

| Tecnología | Uso |
|---|---|
| **React Native + Expo** | Desarrollo de la app móvil |
| **React Navigation** (Bottom Tabs + Native Stack) | Navegación entre pantallas |
| **API pública de ESPN** | Equipos, detalle de equipos y partidos (gratuita y sin llave) |
| **AsyncStorage** | Equipo favorito, preferencias y copia de datos para usar sin internet |
| **expo-location** | Permiso y lectura de ubicación para el estadio más cercano |
| **EAS Build** | Generación del APK |

### Requisitos cubiertos

- ✅ **Consumo de API REST:** lista, detalle, indicador de carga y error con "Reintentar".
- ✅ **Persistencia local:** los datos se conservan al cerrar y volver a abrir la app.
- ✅ **Permiso en tiempo de ejecución:** se explica para qué es y la app sigue funcionando si se niega.
- ✅ **Funciona sin internet** sin cerrarse: muestra un mensaje y los datos guardados.
- ✅ **Nombre e ícono propios.**

## ▶️ Cómo ejecutarlo

**Requisitos:** Node.js 18 o mayor y la app **Expo Go** en tu teléfono.

```bash
git clone https://github.com/santiago3206/emparrillado.git
cd emparrillado
npm install
npx expo start
```

Escanea el código QR con **Expo Go** (Android) o con la cámara (iPhone).

**Generar el APK:**

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

## 📁 Estructura del proyecto

```
App.js                         Navegación (barra inferior + stack de Equipos)
app.json                       Nombre, ícono, paquete y permiso de ubicación
src/
  api.js                       Peticiones a la API de ESPN (JSON → objetos)
  almacenamiento.js            AsyncStorage y copia para usar sin internet
  PreferenciasContext.js       Equipo favorito y preferencias
  estadios.js                  Coordenadas de los estadios y fórmula de Haversine
  tema.js                      Colores
  componentes/Estados.js       Cargando, error con Reintentar y aviso sin conexión
  screens/                     Partidos, Equipos, Detalle, Estadios y Ajustes
docs/                          Diseños, bocetos, capturas e ícono
PROPUESTA.md                   Propuesta del proyecto
AVANCE.md                      Avance de la sesión 7
```

## 💡 Lo más difícil y qué mejoraría

- **Lo más difícil:** que la app funcione sin internet sin cerrarse. Cada respuesta de la API se
  guarda en AsyncStorage. Si una petición falla o tarda más de 10 s, la app muestra la copia
  guardada con un aviso, y si no hay copia, una pantalla de error con "Reintentar".
- **Qué mejoraría:** tema oscuro, notificaciones cuando juegue mi equipo, tabla de posiciones
  completa y marcadores en vivo que se actualicen solos.

---

<sub>Datos de la API pública de ESPN. Proyecto escolar sin fines de lucro, sin relación con la NFL ni con ESPN.</sub>
