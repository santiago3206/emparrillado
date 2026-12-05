// Partidos de la semana (marcadores) traídos de la API
import { useEffect, useState, useCallback } from 'react';
import { View, Text, Image, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { obtenerPartidos, formatoFechaPartido } from '../api';
import { Cargando, ErrorConexion } from '../componentes/Estados';
import { COLORES, sombra } from '../tema';

function FilaEquipo({ equipo, mostrarMarcador }) {
  return (
    <View style={styles.filaEquipo}>
      <Image source={{ uri: equipo.logo }} style={styles.logo} />
      <Text style={[styles.abrev, mostrarMarcador && !equipo.ganador && styles.perdedor]}>
        {equipo.nombre}
      </Text>
      <Text style={[styles.marcador, !equipo.ganador && styles.perdedor]}>
        {mostrarMarcador ? equipo.marcador : ''}
      </Text>
    </View>
  );
}

function TarjetaPartido({ partido }) {
  const enVivo = partido.estado === 'in';
  const mostrarMarcador = partido.estado !== 'pre';
  return (
    <View style={styles.tarjeta}>
      <View style={{ flex: 1 }}>
        <FilaEquipo equipo={partido.visitante} mostrarMarcador={mostrarMarcador} />
        <FilaEquipo equipo={partido.local} mostrarMarcador={mostrarMarcador} />
      </View>
      <View style={styles.estado}>
        {enVivo && <Text style={styles.enVivo}>● En vivo</Text>}
        <Text style={[styles.estadoTexto, partido.estado === 'pre' && styles.estadoPre]}>
          {partido.estado === 'pre'
            ? formatoFechaPartido(partido.fecha)
            : partido.estado === 'post'
            ? 'Final'
            : partido.detalle}
        </Text>
      </View>
    </View>
  );
}

export default function PartidosScreen() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(null);
  const [refrescando, setRefrescando] = useState(false);

  const cargar = useCallback(async (esRefresco = false) => {
    if (esRefresco) setRefrescando(true);
    else setDatos(null);
    setError(null);
    try {
      setDatos(await obtenerPartidos());
    } catch (e) {
      setError(e.message);
    } finally {
      setRefrescando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  if (error && !datos) return <ErrorConexion mensaje={error} onReintentar={() => cargar()} />;
  if (!datos) return <Cargando texto="Cargando partidos…" />;

  return (
    <FlatList
      style={{ backgroundColor: COLORES.fondo }}
      data={datos.partidos}
      keyExtractor={(p) => p.id}
      renderItem={({ item }) => <TarjetaPartido partido={item} />}
      contentContainerStyle={styles.lista}
      refreshControl={<RefreshControl refreshing={refrescando} onRefresh={() => cargar(true)} />}
      ListHeaderComponent={
        <Text style={styles.semana}>
          Semana {datos.semana ?? '–'} · Temporada {datos.temporada ?? ''}
        </Text>
      }
      ListEmptyComponent={<Text style={styles.vacio}>No hay partidos esta semana.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  lista: { padding: 16 },
  semana: { fontSize: 14, color: COLORES.gris, marginBottom: 10, marginLeft: 4 },
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORES.tarjeta,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    ...sombra,
  },
  filaEquipo: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5 },
  logo: { width: 30, height: 30, marginRight: 10 },
  abrev: { flex: 1, fontSize: 16, fontWeight: 'bold', color: COLORES.texto },
  marcador: { fontSize: 20, fontWeight: 'bold', color: COLORES.texto, minWidth: 34, textAlign: 'right' },
  perdedor: { color: COLORES.gris, fontWeight: '500' },
  estado: {
    width: 100,
    borderLeftWidth: 1,
    borderLeftColor: COLORES.borde,
    marginLeft: 12,
    paddingLeft: 12,
    justifyContent: 'center',
  },
  enVivo: { color: COLORES.rojo, fontWeight: 'bold', fontSize: 13, marginBottom: 2 },
  estadoTexto: { fontSize: 13, color: COLORES.gris },
  estadoPre: { color: COLORES.azul, fontWeight: 'bold' },
  vacio: { textAlign: 'center', color: COLORES.gris, marginTop: 40 },
});
