import apiClient from './axiosConfig';

// ─────────────────────────────────────────────────────────────
// SERVICIOS (archivo de P1)
// Cada servicio agrupa las llamadas HTTP de una entidad.
// Las páginas NUNCA usan axios directo: llaman a estos servicios.
// ─────────────────────────────────────────────────────────────

// Fábrica: recibe el nombre del recurso y devuelve un objeto con
// las 5 operaciones CRUD contra /api/v1/<recurso>.
export const crearServicioCrud = (recurso) => ({
  listar: async () => {
    const { data } = await apiClient.get(`/${recurso}`); // GET    /recurso
    return data;
  },
  obtenerPorId: async (id) => {
    const { data } = await apiClient.get(`/${recurso}/${id}`); // GET    /recurso/1
    return data;
  },
  crear: async (payload) => {
    const { data } = await apiClient.post(`/${recurso}`, payload); // POST   /recurso (JSON)
    return data;
  },
  actualizar: async (id, payload) => {
    const { data } = await apiClient.put(`/${recurso}/${id}`, payload); // PUT    /recurso/1
    return data;
  },
  eliminar: async (id) => {
    await apiClient.delete(`/${recurso}/${id}`); // DELETE /recurso/1
  },
});

// ── Servicios de Nómada Austral ──────────────────────────────
export const destinoService = crearServicioCrud('destinos'); // CU-01 (P2)
export const clienteService = crearServicioCrud('clientes'); // CU-02 (P2)
export const paqueteService = crearServicioCrud('paquetes'); // CU-03 (P3)

// CU-04 (P3): además del CRUD, las reservas se cancelan con PATCH.
export const reservaService = {
  ...crearServicioCrud('reservas'),
  // PATCH /api/v1/reservas/{id}/cancelar (sin body).
  // El backend cambia el estado a CANCELADA y devuelve los cupos al paquete.
  cancelar: async (id) => {
    const { data } = await apiClient.patch(`/reservas/${id}/cancelar`);
    return data;
  },
};

// ── SOLO PARA EL EJEMPLO DEL PROFE ───────────────────────────
// Lo usa CrudEntidadPage.jsx (página de ejemplo para copiar).
// Al final del proyecto se borran: esta línea, CrudEntidadPage.jsx
// y tests/CrudEntidadPage.test.jsx (ver GUIA-EQUIPO.md, paso 6).
export const sucursalService = crearServicioCrud('sucursales');
