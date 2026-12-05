// Pantallas de estado reutilizables: cargando y error con "Reintentar"
import { View, Text, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORES } from '../tema';

export function Cargando({ texto = 'Cargando…' }) {
  return (
    <View style={styles.centro}>
      <ActivityIndicator size="large" color={COLORES.azul} />
      <Text style={styles.textoCarga}>{texto}</Text>
    </View>
  );
}

export function ErrorConexion({ mensaje, onReintentar }) {
  return (
    <View style={styles.centro}>
      <View style={styles.circulo}>
        <Text style={styles.icono}>📡</Text>
      </View>
      <Text style={styles.titulo}>No hay conexión a internet</Text>
      <Text style={styles.mensaje}>{mensaje || 'Revisa tu conexión e intenta de nuevo.'}</Text>
      <TouchableOpacity style={styles.boton} onPress={onReintentar}>
        <Text style={styles.botonTexto}>Reintentar</Text>
      </TouchableOpacity>
    </View>
  );
}

// Aviso que aparece cuando no hay internet pero hay datos guardados
export function AvisoSinConexion({ guardadoEn, onReintentar }) {
  const d = new Date(guardadoEn);
  const hora = `${d.getDate()}/${d.getMonth() + 1} ${String(d.getHours()).padStart(2, '0')}:${String(
    d.getMinutes()
  ).padStart(2, '0')}`;
  return (
    <View style={styles.aviso}>
      <Text style={styles.avisoTexto}>📡 Sin conexión · mostrando datos guardados ({hora})</Text>
      <TouchableOpacity onPress={onReintentar}>
        <Text style={styles.avisoBoton}>Reintentar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  aviso: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDECEA',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginHorizontal: 16,
    marginTop: 12,
  },
  avisoTexto: { flex: 1, color: COLORES.rojo, fontSize: 13 },
  avisoBoton: { color: COLORES.azul, fontWeight: 'bold', fontSize: 14, marginLeft: 10 },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    backgroundColor: COLORES.fondo,
  },
  textoCarga: { marginTop: 14, fontSize: 16, color: COLORES.gris },
  circulo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FDE8E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  icono: { fontSize: 42 },
  titulo: { fontSize: 20, fontWeight: 'bold', color: COLORES.texto, textAlign: 'center' },
  mensaje: { fontSize: 15, color: COLORES.gris, marginTop: 6, textAlign: 'center' },
  boton: {
    marginTop: 24,
    backgroundColor: COLORES.azul,
    borderRadius: 24,
    paddingVertical: 13,
    paddingHorizontal: 44,
  },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
