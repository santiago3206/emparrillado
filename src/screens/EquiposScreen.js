// Lista de los 32 equipos traídos de la API + buscador + equipo favorito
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
import { conCache } from '../almacenamiento';
import { usePreferencias } from '../PreferenciasContext';
import { Cargando, ErrorConexion, AvisoSinConexion } from '../componentes/Estados';
import { COLORES, sombra } from '../tema';

const FilaEquipo = memo(function FilaEquipo({ equipo, esFavorito, onPress, onFavorito }) {
  return (
    <TouchableOpacity
      style={[styles.fila, esFavorito && styles.filaFavorito]}
      onPress={() => onPress(equipo)}
      activeOpacity={0.7}
    >
      <View style={[styles.logoFondo, { backgroundColor: equipo.color + '18' }]}>
        <Image source={{ uri: equipo.logo }} style={styles.logo} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.nombre}>{equipo.nombre}</Text>
        <Text style={styles.sub}>
          {equipo.abreviatura} · {equipo.ciudad}
        </Text>
      </View>
      <TouchableOpacity onPress={() => onFavorito(equipo)} hitSlop={12} style={{ padding: 4 }}>
        <Text style={[styles.estrella, esFavorito && styles.estrellaActiva]}>
          {esFavorito ? '★' : '☆'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
});

export default function EquiposScreen({ navigation }) {
  const { favorito, alternarFavorito, miEquipoPrimero } = usePreferencias();
  const [equipos, setEquipos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [sinConexion, setSinConexion] = useState(null); // fecha de la copia guardada
  const [refrescando, setRefrescando] = useState(false);
  const [busqueda, setBusqueda] = useState('');

  // La petición es asíncrona: la interfaz sigue respondiendo mientras llegan los datos
  const cargar = useCallback(async (esRefresco = false) => {
    esRefresco ? setRefrescando(true) : setCargando(true);
    setError(null);
    try {
      const r = await conCache('equipos', obtenerEquipos);
      setEquipos(r.datos);
      setSinConexion(r.desdeCache ? r.guardadoEn : null);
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
    let lista = !q
      ? equipos
      : equipos.filter(
          (e) =>
            e.nombre.toLowerCase().includes(q) ||
            e.abreviatura.toLowerCase().includes(q) ||
            e.ciudad.toLowerCase().includes(q)
        );
    if (miEquipoPrimero && favorito) {
      lista = [...lista].sort((a, b) => (b.id === favorito.id) - (a.id === favorito.id));
    }
    return lista;
  }, [equipos, busqueda, favorito, miEquipoPrimero]);

  const abrir = useCallback(
    (equipo) => navigation.navigate('DetalleEquipo', { id: equipo.id, nombre: equipo.nombre }),
    [navigation]
  );

  if (cargando) return <Cargando texto="Cargando equipos…" />;
  if (error && equipos.length === 0)
    return <ErrorConexion mensaje={error} onReintentar={() => cargar()} />;

  return (
    <View style={styles.pantalla}>
      {sinConexion && <AvisoSinConexion guardadoEn={sinConexion} onReintentar={() => cargar()} />}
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
        extraData={favorito}
        renderItem={({ item }) => (
          <FilaEquipo
            equipo={item}
            esFavorito={favorito?.id === item.id}
            onPress={abrir}
            onFavorito={alternarFavorito}
          />
        )}
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={refrescando} onRefresh={() => cargar(true)} />}
        ListHeaderComponent={
          <Text style={styles.contador}>
            {filtrados.length} {filtrados.length === 1 ? 'equipo' : 'equipos'} · Toca ☆ para elegir tu
            favorito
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
  filaFavorito: { borderWidth: 2, borderColor: COLORES.amarillo },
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
  estrella: { fontSize: 26, color: '#C5CAD6' },
  estrellaActiva: { color: COLORES.amarillo },
  vacio: { textAlign: 'center', color: COLORES.gris, marginTop: 40, fontSize: 15 },
});
