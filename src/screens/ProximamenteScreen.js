// Pantalla temporal para las secciones que se terminan en las siguientes sesiones
import { View, Text, StyleSheet } from 'react-native';
import { COLORES } from '../tema';

export default function ProximamenteScreen({ route }) {
  const { emoji = '🚧', texto = 'Esta sección estará lista pronto.' } = route.params ?? {};
  return (
    <View style={styles.centro}>
      <Text style={{ fontSize: 56 }}>{emoji}</Text>
      <Text style={styles.titulo}>Próximamente</Text>
      <Text style={styles.texto}>{texto}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    backgroundColor: COLORES.fondo,
  },
  titulo: { fontSize: 22, fontWeight: 'bold', color: COLORES.texto, marginTop: 12 },
  texto: { fontSize: 15, color: COLORES.gris, marginTop: 6, textAlign: 'center' },
});
