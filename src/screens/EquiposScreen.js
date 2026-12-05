// Lista de los 32 equipos traídos de la API + buscador (reto extra)
import { useEffect, useState, useCallback, useMemo, memo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { obtenerEquipos } from '../api';
import { Cargando, ErrorConexion } from '../componentes/Estados';
import { COLORES, sombra } from '../tema';

const FilaEquipo = memo(function FilaEquipo({ equipo, onPress }) {
  return (
    <TouchableOpacity style={styles.fila} onPress={() => onPress(equipo)} activeOpacity={0.7}>
      <View style={[styles.logoFondo, { backgroundColor: equipo.color + '18' }]}>
        <Image source={{ uri: equipo.logo }} style={styles.logo} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.nombre}>{equipo.nombre}</Text>
        <Text style={styles.sub}>
          {equipo.abreviatura} · {equipo.ciudad}
        </Text>
      </View>
      <Text style={styles.flecha}>›</Text>
    </TouchableOpacity>
  );
});

export default function EquiposScreen({ navigation }) {
  const [equipos, setEquipos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [refrescando, setRefrescando] = useState(false);
  const [busqueda, setBusqueda] = useState('');

  // La petición es asíncrona: la interfaz sigue respondiendo mientras llegan los datos
  const cargar = useCallback(async (esRefresco = false) => {
    esRefresco ? setRefrescando(true) : setCargando(true);
    setError(null);
    try {
      setEquipos(await obtenerEquipos());
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
      setRefrescando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return equipos;
    return equipos.filter(
      (e) =>
        e.nombre.toLowerCase().includes(q) ||
        e.abreviatura.toLowerCase().includes(q) ||
        e.ciudad.toLowerCase().includes(q)
    );
  }, [equipos, busqueda]);

  const abrir = useCallback(
    (equipo) => navigation.navigate('DetalleEquipo', { id: equipo.id, nombre: equipo.nombre }),
    [navigation]
  );

  if (cargando) return <Cargando texto="Cargando equipos…" />;
  if (error && equipos.length === 0)
    return <ErrorConexion mensaje={error} onReintentar={() => cargar()} />;

  return (
    <View style={styles.pantalla}>
      <View style={styles.buscador}>
        <Text style={styles.lupa}>🔍</Text>
        <TextInput
          style={styles.input}
          value={busqueda}
          onChangeText={setBusqueda}
          placeholder="Buscar equipo, ciudad o abreviatura…"
          placeholderTextColor={COLORES.gris}
          autoCorrect={false}
          clearButtonMode="while-editing"
        />
      </View>

      <FlatList
        data={filtrados}
        keyExtractor={(e) => e.id}
        renderItem={({ item }) => <FilaEquipo equipo={item} onPress={abrir} />}
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={refrescando} onRefresh={() => cargar(true)} />}
        ListHeaderComponent={
          <Text style={styles.contador}>
            {filtrados.length} {filtrados.length === 1 ? 'equipo' : 'equipos'}
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.vacio}>No se encontró ningún equipo con "{busqueda}".</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: COLORES.fondo },
  buscador: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORES.tarjeta,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLORES.borde,
    marginHorizontal: 16,
    marginTop: 14,
    paddingHorizontal: 14,
  },
  lupa: { fontSize: 15, marginRight: 6 },
  input: { flex: 1, fontSize: 15, paddingVertical: 10, color: COLORES.texto },
  lista: { padding: 16, paddingTop: 8 },
  contador: { fontSize: 13, color: COLORES.gris, marginBottom: 8, marginLeft: 4 },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORES.tarjeta,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    ...sombra,
  },
  logoFondo: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  logo: { width: 38, height: 38 },
  nombre: { fontSize: 16, fontWeight: 'bold', color: COLORES.texto },
  sub: { fontSize: 13, color: COLORES.gris, marginTop: 2 },
  flecha: { fontSize: 26, color: '#C5CAD6', marginLeft: 8 },
  vacio: { textAlign: 'center', color: COLORES.gris, marginTop: 40, fontSize: 15 },
});
