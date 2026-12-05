// Persistencia local con AsyncStorage (los datos sobreviven al cerrar la app)
import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIJO = '@emparrillado/';

export async function leer(clave, porDefecto = null) {
  try {
    const texto = await AsyncStorage.getItem(PREFIJO + clave);
    return texto != null ? JSON.parse(texto) : porDefecto;
  } catch {
    return porDefecto;
  }
}

export async function guardar(clave, valor) {
  try {
    await AsyncStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
  } catch {
    // Si no se puede guardar, la app sigue funcionando
  }
}

// Borra solo los datos de esta app
export async function borrarTodo() {
  const claves = await AsyncStorage.getAllKeys();
  await AsyncStorage.multiRemove(claves.filter((c) => c.startsWith(PREFIJO)));
}

// Pide datos a internet y guarda una copia. Si no hay internet, regresa la copia guardada.
// Resultado: { datos, desdeCache, guardadoEn }
export async function conCache(clave, pedir) {
  try {
    const datos = await pedir();
    const guardadoEn = Date.now();
    guardar('cache/' + clave, { datos, guardadoEn });
    return { datos, desdeCache: false, guardadoEn };
  } catch (error) {
    const copia = await leer('cache/' + clave);
    if (copia) return { datos: copia.datos, desdeCache: true, guardadoEn: copia.guardadoEn };
    throw error; // sin internet y sin copia guardada: la pantalla muestra el error
  }
}
