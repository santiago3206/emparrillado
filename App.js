// Emparrillado — la NFL en español
// React Native + Expo + React Navigation + API pública de ESPN
//
// Barra inferior:
//   Partidos  → marcadores de la semana
//   Equipos   → Stack: lista de 32 equipos → detalle del equipo
//   Estadios  → estadio más cercano (ubicación, sesión 7)
//   Ajustes   → equipo favorito y preferencias (sesión 7)

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import PartidosScreen from './src/screens/PartidosScreen';
import EquiposScreen from './src/screens/EquiposScreen';
import DetalleEquipoScreen from './src/screens/DetalleEquipoScreen';
import ProximamenteScreen from './src/screens/ProximamenteScreen';
import { COLORES } from './src/tema';

const Tab = createBottomTabNavigator();
const EquiposStack = createNativeStackNavigator();

const encabezado = {
  headerStyle: { backgroundColor: COLORES.azul },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

function EquiposNavegacion() {
  return (
    <EquiposStack.Navigator screenOptions={encabezado}>
      <EquiposStack.Screen name="ListaEquipos" component={EquiposScreen} options={{ title: 'Equipos' }} />
      <EquiposStack.Screen
        name="DetalleEquipo"
        component={DetalleEquipoScreen}
        options={({ route }) => ({ title: route.params?.nombre ?? 'Equipo' })}
      />
    </EquiposStack.Navigator>
  );
}

const icono = (emoji) => ({ focused }) =>
  <Text style={{ fontSize: 21, opacity: focused ? 1 : 0.45 }}>{emoji}</Text>;

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={{
          ...encabezado,
          tabBarActiveTintColor: COLORES.azul,
          tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        }}
      >
        <Tab.Screen
          name="Partidos"
          component={PartidosScreen}
          options={{ title: 'Partidos de la semana', tabBarLabel: 'Partidos', tabBarIcon: icono('🏈') }}
        />
        <Tab.Screen
          name="Equipos"
          component={EquiposNavegacion}
          options={{ headerShown: false, tabBarIcon: icono('🛡️') }}
        />
        <Tab.Screen
          name="Estadios"
          component={ProximamenteScreen}
          initialParams={{ emoji: '📍', texto: 'Aquí verás el estadio NFL más cercano a ti.' }}
          options={{ title: 'Estadio más cercano', tabBarLabel: 'Estadios', tabBarIcon: icono('📍') }}
        />
        <Tab.Screen
          name="Ajustes"
          component={ProximamenteScreen}
          initialParams={{ emoji: '⚙️', texto: 'Aquí podrás elegir tu equipo favorito.' }}
          options={{ tabBarIcon: icono('⚙️') }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
