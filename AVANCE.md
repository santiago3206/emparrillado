# AVANCE — Emparrillado 🏈

**Alumno:** Santiago Alberto Gámez Natividad  
**Sesión 7:** Sensores y permisos + avance del proyecto

## ✅ Qué funciona

### Navegación
Todas las pantallas son navegables con una barra inferior de 4 pestañas:
**Partidos**, **Equipos** (lista → detalle), **Estadios** y **Ajustes**.

### API (sesión 6, actividad 0007)
- **Partidos de la semana:** marcadores, estado (programado, en vivo o final) y fecha de cada partido.
- **Equipos:** los 32 equipos con logo y buscador por nombre, ciudad o abreviatura.
- **Detalle del equipo:** récord, posición, estadio, ciudad, tipo de estadio y próximo partido.
- Indicador de carga mientras llegan los datos y pantalla de error con **Reintentar**.
- Las peticiones tienen un tiempo límite de 10 s, así que la interfaz nunca se queda bloqueada.

### Persistencia local (AsyncStorage)
- **Equipo favorito:** se marca con la ☆ en la lista o en el detalle.
- **Preferencia "Mostrar mi equipo primero":** ordena los partidos y la lista de equipos.
- **Copia de los últimos datos descargados:** si no hay internet, la app muestra los datos
  guardados con el aviso "Sin conexión · mostrando datos guardados".
- **Borrar datos guardados** desde Ajustes, con confirmación.

### Sensor / permiso: Ubicación (sesión 7)
- La pantalla **Estadio más cercano** explica para qué se usa la ubicación y pide el permiso
  en tiempo de ejecución (`expo-location`).
- **Permiso aceptado:** calcula la distancia a los 30 estadios NFL (fórmula de Haversine), muestra
  el más cercano y ordena la lista. Cada estadio se abre en el mapa del teléfono.
- **Permiso negado:** la app no se cierra. Muestra un mensaje, la lista sin distancias y un
  botón para intentarlo de nuevo, o para abrir los ajustes del teléfono si ya no se puede volver a preguntar.
- El estadio de tu equipo favorito se resalta.

### Identidad de la app
- Nombre propio **Emparrillado** e ícono propio (`assets/icon.png` e ícono adaptable de Android).

## ⏳ Qué falta

- [ ] `README.md` final con capturas de cada pantalla y enlace al video demo.
- [ ] Generar el **APK** y subirlo a *Releases*.
- [ ] Video demo de 2 a 3 minutos.
- [ ] Mejora a futuro: tema oscuro (está en la propuesta, pero se dejó para después).

## Estructura del código

```
App.js                         Navegación (barra inferior + stack de Equipos)
src/
  api.js                       Peticiones a la API de ESPN y conversión de JSON a objetos
  almacenamiento.js            AsyncStorage: leer, guardar y copia para usar sin internet
  PreferenciasContext.js       Equipo favorito y preferencias
  estadios.js                  Coordenadas de los estadios y cálculo de distancia
  tema.js                      Colores
  componentes/Estados.js       Cargando, error con Reintentar y aviso sin conexión
  screens/
    PartidosScreen.js
    EquiposScreen.js
    DetalleEquipoScreen.js
    EstadiosScreen.js
    AjustesScreen.js
```
