// Equipo favorito y preferencias, guardados en el teléfono y compartidos con todas las pantallas
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { leer, guardar, borrarTodo } from './almacenamiento';

const INICIALES = {
  favorito: null, // { id, nombre, abreviatura, logo, color }
  miEquipoPrimero: true,
};

const PreferenciasContext = createContext(null);

export function PreferenciasProvider({ children }) {
  const [prefs, setPrefs] = useState(INICIALES);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    leer('preferencias', INICIALES).then((guardadas) => {
      setPrefs({ ...INICIALES, ...guardadas });
      setCargado(true);
    });
  }, []);

  useEffect(() => {
    if (cargado) guardar('preferencias', prefs);
  }, [prefs, cargado]);

  const alternarFavorito = useCallback((equipo) => {
    setPrefs((p) => ({
      ...p,
      favorito:
        p.favorito?.id === equipo.id
          ? null
          : {
              id: equipo.id,
              nombre: equipo.nombre,
              abreviatura: equipo.abreviatura,
              logo: equipo.logo,
              color: equipo.color,
            },
    }));
  }, []);

  const setMiEquipoPrimero = (v) => setPrefs((p) => ({ ...p, miEquipoPrimero: v }));

  const borrarDatos = async () => {
    await borrarTodo();
    setPrefs(INICIALES);
  };

  return (
    <PreferenciasContext.Provider
      value={{ ...prefs, cargado, alternarFavorito, setMiEquipoPrimero, borrarDatos }}
    >
      {children}
    </PreferenciasContext.Provider>
  );
}

export const usePreferencias = () => useContext(PreferenciasContext);
