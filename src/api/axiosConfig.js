import axios from 'axios';

// ─────────────────────────────────────────────────────────────
// CONEXIÓN CON EL BACKEND (archivo de P1)
// Todas las páginas usan esta instancia de axios. Aquí se define
// a qué servidor se habla y cómo se traducen los errores.
// ─────────────────────────────────────────────────────────────

// Nuestro grupo tiene Nómada Austral → puerto 8081.
// (8082 es AndesDrive y 8083 es Pulso Urbano Gym: no los usamos)
const PUERTO_BACKEND = 8081;

const apiClient = axios.create({
  // Todas las rutas de los servicios se agregan a esta URL base.
  // Ej: apiClient.get('/destinos') → GET http://localhost:8081/api/v1/destinos
  baseURL: `http://localhost:${PUERTO_BACKEND}/api/v1`,
  headers: {
    // Le avisa al backend que los datos van en formato JSON.
    'Content-Type': 'application/json',
  },
});

// Interceptor de respuestas: se ejecuta ANTES de que la página reciba el error.
// Convierte la respuesta 400 del backend en un Error con un mensaje legible,
// que las páginas muestran con <AlertaError mensaje={error} />.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data;
    let mensajeLegible = 'Error de conexión con el servidor.';

    if (data) {
      if (data.detalles) {
        // Errores de validación (@NotBlank, @Min, @Email...):
        // { detalles: { email: "Formato inválido" } } → "email: Formato inválido"
        mensajeLegible = Object.entries(data.detalles)
          .map(([campo, msg]) => `${campo}: ${msg}`)
          .join(' | ');
      } else if (data.mensaje) {
        // Errores de regla de negocio: ej. "Cupos insuficientes. Disponibles: 10"
        mensajeLegible = data.mensaje;
      }
    }

    return Promise.reject(new Error(mensajeLegible));
  }
);

export default apiClient;
