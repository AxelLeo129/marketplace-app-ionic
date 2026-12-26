// Entorno para desarrollo contra la API Flask corriendo en tu máquina.
// Se usa con: ionic serve -- --configuration local  (o ng serve --configuration local)
// Flask en local no tiene el prefijo /api (en el servidor lo quita nginx).

export const environment = {
  production: false,
  // Reemplazar por la API key de Google Maps del proyecto de SIT (Maps JavaScript, Places y Geocoding)
  googleMapsApiKey: 'AIzaSyAGXSM-EkMVJ-zNGPT0H2ILVXm2gJMUfzg',
  serverBaseUrl: 'http://127.0.0.1:8000',
  stripe: {
    publishableKey: 'your_test_publishable_key',
    secretKey: 'your_test_secret_key',
  },
};
