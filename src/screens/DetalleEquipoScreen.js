// Detalle de un equipo (6 datos) traído de la API
import { useEffect, useState, useCallback } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { obtenerEquipo, formatoFechaPartido } from '../api';
import { conCache } from '../almacenamiento';
import { usePreferencias } from '../PreferenciasContext';
import { Cargando, ErrorConexion, AvisoSinConexion } from '../componentes/Estados';
import { COLORES, sombra } from '../tema';

function Dato({ etiqueta, valor, ultimo }) {
  return (
    <View style={[styles.dato, !ultimo && styles.datoLinea]}>
      <Text style={styles.datoEtiqueta}>{etiqueta}</Text>
      <Text style={styles.datoValor}>{valor}</Text>
    </View>
  );
}

export default function DetalleEquipoScreen({ route }) {
  const { id } = route.params;
  const { favorito, alternarFavorito } = usePreferencias();
  const [equipo, setEquipo] = useState(null);
  const [error, setError] = useState(null);
  const [sinConexion, setSinConexion] = useState(null);

  const cargar = useCallback(async () => {
    setError(null);
    setEquipo(null);
    try {
      const r = await conCache(`equipo/${id}`, () => obtenerEquipo(id));
      setEquipo(r.datos);
      setSinConexion(r.desdeCache ? r.guardadoEn : null);
    } catch (e) {
      setError(e.message);
    }
  }, [id]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  if (error) return <ErrorConexion mensaje={error} onReintentar={cargar} />;
  if (!equipo) return <Cargando texto="Cargando equipo…" />;

  const proximo = equipo.proximoPartido
    ? `${equipo.proximoPartido.nombre}\n${formatoFechaPartido(equipo.proximoPartido.fecha)}`
    : 'Sin partidos programados';

  const esFavorito = favorito?.id === equipo.id;

  return (
    <ScrollView style={styles.pantalla} contentContainerStyle={{ paddingBottom: 30 }}>
      {sinConexion && <AvisoSinConexion guardadoEn={sinConexion} onReintentar={cargar} />}
      <View style={[styles.cabecera, { backgroundColor: equipo.color }]}>
        <View style={styles.logoFondo}>
          <Image source={{ uri: equipo.logo }} style={styles.logo} />
        </View>
        <Text style={styles.nombre}>{equipo.nombre}</Text>
        <Text style={styles.posicion}>{equipo.posicion}</Text>
      </View>

      <TouchableOpacity
        style={[styles.botonFavorito, esFavorito && styles.botonFavoritoActivo]}
        onPress={() => alternarFavorito(equipo)}
      >
        <Text style={[styles.botonFavoritoTexto, esFavorito && { color: COLORES.azul }]}>
          {esFavorito ? '★  Es tu equipo favorito' : '☆  Marcar como favorito'}
        </Text>
      </TouchableOpacity>

      <View style={styles.tarjeta}>
        <Dato etiqueta="Récord" valor={equipo.record} />
        <Dato etiqueta="Posición" valor={equipo.posicion} />
        <Dato etiqueta="Estadio" valor={equipo.estadio} />
        <Dato etiqueta="Ciudad" valor={equipo.ciudad} />
        <Dato
          etiqueta="Tipo de estadio"
          valor={equipo.techado == null ? 'Sin datos' : equipo.techado ? 'Techado' : 'Al aire libre'}
        />
        <Dato etiqueta="Próximo partido" valor={proximo} ultimo />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: COLORES.fondo },
  cabecera: { alignItems: 'center', paddingTop: 24, paddingBottom: 28 },
  logoFondo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: { width: 96, height: 96 },
  nombre: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginTop: 14, textAlign: 'center' },
  posicion: { fontSize: 15, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  botonFavorito: {
    backgroundColor: COLORES.azul,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
  },
  botonFavoritoActivo: { backgroundColor: '#FFF6DD', borderWidth: 2, borderColor: COLORES.amarillo },
  botonFavoritoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  tarjeta: {
    backgroundColor: COLORES.tarjeta,
    borderRadius: 14,
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 16,
    ...sombra,
  },
  dato: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  datoLinea: { borderBottomWidth: 1, borderBottomColor: COLORES.borde },
  datoEtiqueta: { fontSize: 14, color: COLORES.gris },
  datoValor: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORES.texto,
    textAlign: 'right',
    flexShrink: 1,
    marginLeft: 16,
  },
});
