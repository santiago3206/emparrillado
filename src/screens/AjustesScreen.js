// Ajustes: equipo favorito, preferencias guardadas y "Acerca de"
import { View, Text, Image, Switch, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import { usePreferencias } from '../PreferenciasContext';
import { COLORES, sombra } from '../tema';

export default function AjustesScreen({ navigation }) {
  const { favorito, miEquipoPrimero, setMiEquipoPrimero, borrarDatos } = usePreferencias();

  const confirmarBorrado = () =>
    Alert.alert(
      'Borrar datos guardados',
      'Se borrará tu equipo favorito, tus preferencias y la copia de datos para usar sin internet.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Borrar',
          style: 'destructive',
          onPress: async () => {
            await borrarDatos();
            Alert.alert('Listo', 'Se borraron los datos guardados.');
          },
        },
      ]
    );

  const irAEquipos = () => navigation.navigate('Equipos', { screen: 'ListaEquipos' });

  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <Text style={styles.seccion}>Mi equipo favorito</Text>
      <TouchableOpacity style={[styles.tarjeta, styles.fila]} onPress={irAEquipos}>
        {favorito ? (
          <>
            <View style={[styles.logoFondo, { backgroundColor: favorito.color + '18' }]}>
              <Image source={{ uri: favorito.logo }} style={styles.logo} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.titulo}>{favorito.nombre}</Text>
              <Text style={styles.sub}>Toca para cambiarlo</Text>
            </View>
          </>
        ) : (
          <View style={{ flex: 1 }}>
            <Text style={styles.titulo}>Aún no eliges equipo</Text>
            <Text style={styles.sub}>Ve a Equipos y toca la ☆ de tu favorito</Text>
          </View>
        )}
        <Text style={styles.enlace}>{favorito ? 'Cambiar ›' : 'Elegir ›'}</Text>
      </TouchableOpacity>

      <Text style={styles.seccion}>Preferencias</Text>
      <View style={[styles.tarjeta, styles.fila]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.titulo}>Mostrar mi equipo primero</Text>
          <Text style={styles.sub}>En Partidos y en la lista de Equipos</Text>
        </View>
        <Switch
          value={miEquipoPrimero}
          onValueChange={setMiEquipoPrimero}
          trackColor={{ false: '#D0D4DE', true: COLORES.azul }}
          thumbColor="#fff"
        />
      </View>

      <TouchableOpacity style={[styles.tarjeta, { marginTop: 12 }]} onPress={confirmarBorrado}>
        <Text style={[styles.titulo, { color: COLORES.rojo }]}>Borrar datos guardados</Text>
      </TouchableOpacity>

      <Text style={styles.seccion}>Acerca de</Text>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Emparrillado v1.0</Text>
        <Text style={styles.sub}>La NFL en español.</Text>
        <Text style={styles.sub}>Datos: API pública de ESPN.</Text>
        <Text style={styles.sub}>Hecho por Santiago Gámez · UAdeC</Text>
      </View>

      <Text style={styles.nota}>💾 Tus preferencias se guardan en este teléfono.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: COLORES.fondo },
  seccion: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORES.gris,
    textTransform: 'uppercase',
    marginTop: 18,
    marginBottom: 8,
    marginLeft: 4,
  },
  tarjeta: { backgroundColor: COLORES.tarjeta, borderRadius: 14, padding: 16, ...sombra },
  fila: { flexDirection: 'row', alignItems: 'center' },
  logoFondo: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  logo: { width: 36, height: 36 },
  titulo: { fontSize: 16, fontWeight: 'bold', color: COLORES.texto },
  sub: { fontSize: 13, color: COLORES.gris, marginTop: 3 },
  enlace: { fontSize: 14, fontWeight: 'bold', color: COLORES.azul, marginLeft: 8 },
  nota: { textAlign: 'center', color: COLORES.gris, fontSize: 13, marginTop: 24 },
});
