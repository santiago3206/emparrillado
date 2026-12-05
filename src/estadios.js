// Estadios de la NFL con coordenadas aproximadas (latitud, longitud).
// Se usan para calcular la distancia desde la ubicación del usuario.
export const ESTADIOS = [
  { nombre: 'State Farm Stadium', ciudad: 'Glendale, AZ', equipos: ['ARI'], lat: 33.5276, lon: -112.2626 },
  { nombre: 'Mercedes-Benz Stadium', ciudad: 'Atlanta, GA', equipos: ['ATL'], lat: 33.7554, lon: -84.4008 },
  { nombre: 'M&T Bank Stadium', ciudad: 'Baltimore, MD', equipos: ['BAL'], lat: 39.278, lon: -76.6227 },
  { nombre: 'Highmark Stadium', ciudad: 'Orchard Park, NY', equipos: ['BUF'], lat: 42.7738, lon: -78.787 },
  { nombre: 'Bank of America Stadium', ciudad: 'Charlotte, NC', equipos: ['CAR'], lat: 35.2258, lon: -80.8528 },
  { nombre: 'Soldier Field', ciudad: 'Chicago, IL', equipos: ['CHI'], lat: 41.8623, lon: -87.6167 },
  { nombre: 'Paycor Stadium', ciudad: 'Cincinnati, OH', equipos: ['CIN'], lat: 39.0955, lon: -84.5161 },
  { nombre: 'Huntington Bank Field', ciudad: 'Cleveland, OH', equipos: ['CLE'], lat: 41.5061, lon: -81.6995 },
  { nombre: 'AT&T Stadium', ciudad: 'Arlington, TX', equipos: ['DAL'], lat: 32.7473, lon: -97.0945 },
  { nombre: 'Empower Field at Mile High', ciudad: 'Denver, CO', equipos: ['DEN'], lat: 39.7439, lon: -105.0201 },
  { nombre: 'Ford Field', ciudad: 'Detroit, MI', equipos: ['DET'], lat: 42.34, lon: -83.0456 },
  { nombre: 'Lambeau Field', ciudad: 'Green Bay, WI', equipos: ['GB'], lat: 44.5013, lon: -88.0622 },
  { nombre: 'NRG Stadium', ciudad: 'Houston, TX', equipos: ['HOU'], lat: 29.6847, lon: -95.4107 },
  { nombre: 'Lucas Oil Stadium', ciudad: 'Indianápolis, IN', equipos: ['IND'], lat: 39.7601, lon: -86.1639 },
  { nombre: 'EverBank Stadium', ciudad: 'Jacksonville, FL', equipos: ['JAX'], lat: 30.3239, lon: -81.6373 },
  { nombre: 'GEHA Field at Arrowhead', ciudad: 'Kansas City, MO', equipos: ['KC'], lat: 39.0489, lon: -94.4839 },
  { nombre: 'Allegiant Stadium', ciudad: 'Las Vegas, NV', equipos: ['LV'], lat: 36.0909, lon: -115.1833 },
  { nombre: 'SoFi Stadium', ciudad: 'Inglewood, CA', equipos: ['LAR', 'LAC'], lat: 33.9535, lon: -118.3392 },
  { nombre: 'Hard Rock Stadium', ciudad: 'Miami Gardens, FL', equipos: ['MIA'], lat: 25.958, lon: -80.2389 },
  { nombre: 'U.S. Bank Stadium', ciudad: 'Minneapolis, MN', equipos: ['MIN'], lat: 44.9737, lon: -93.2581 },
  { nombre: 'Gillette Stadium', ciudad: 'Foxborough, MA', equipos: ['NE'], lat: 42.0909, lon: -71.2643 },
  { nombre: 'Caesars Superdome', ciudad: 'Nueva Orleans, LA', equipos: ['NO'], lat: 29.9511, lon: -90.0812 },
  { nombre: 'MetLife Stadium', ciudad: 'East Rutherford, NJ', equipos: ['NYG', 'NYJ'], lat: 40.8135, lon: -74.0745 },
  { nombre: 'Lincoln Financial Field', ciudad: 'Filadelfia, PA', equipos: ['PHI'], lat: 39.9008, lon: -75.1675 },
  { nombre: 'Acrisure Stadium', ciudad: 'Pittsburgh, PA', equipos: ['PIT'], lat: 40.4468, lon: -80.0158 },
  { nombre: "Levi's Stadium", ciudad: 'Santa Clara, CA', equipos: ['SF'], lat: 37.403, lon: -121.97 },
  { nombre: 'Lumen Field', ciudad: 'Seattle, WA', equipos: ['SEA'], lat: 47.5952, lon: -122.3316 },
  { nombre: 'Raymond James Stadium', ciudad: 'Tampa, FL', equipos: ['TB'], lat: 27.9759, lon: -82.5033 },
  { nombre: 'Nissan Stadium', ciudad: 'Nashville, TN', equipos: ['TEN'], lat: 36.1665, lon: -86.7713 },
  { nombre: 'Northwest Stadium', ciudad: 'Landover, MD', equipos: ['WSH'], lat: 38.9077, lon: -76.8645 },
];

// Distancia en km entre dos puntos (fórmula de Haversine)
export function distanciaKm(lat1, lon1, lat2, lon2) {
  const rad = (g) => (g * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const formatoKm = (km) =>
  km < 10 ? `${km.toFixed(1)} km` : `${Math.round(km).toLocaleString('es-MX')} km`;
