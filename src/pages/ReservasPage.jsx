// ─────────────────────────────────────────────────────────────
// CU-04 · RESERVAS Y CUPOS             RESPONSABLE: P3
// Ruta: /reservas · Servicios: reservaService + clienteService + paqueteService
// API: GET/POST /api/v1/reservas · PATCH /api/v1/reservas/{id}/cancelar
//
// QUÉ HAY QUE HACER (paso a paso en GUIA-EQUIPO.md, sección P3):
//  1. Cargar reservas, clientes y paquetes con Promise.all.
//  2. Formulario (label → atributo JSON):
//       Cliente → cliente: { id }*   Paquete turístico → paqueteTuristico: { id }*  (¡NO "paquete"!)
//       Fecha de viaje → fechaViaje* (input type="date")   Cantidad de pasajeros → cantidadPasajeros* (mín. 1)
//  3. Botón del formulario: "Reservar". Botón de cada fila: "Cancelar" (solo si está CONFIRMADA).
//  4. Después de reservar o cancelar, volver a cargar TODO (así se ven los cupos nuevos).
//  5. Si no hay cupos, el backend responde 400 y se muestra con <AlertaError />.
// ─────────────────────────────────────────────────────────────

export default function ReservasPage() {
  return (
    <div>
      <h2 className="mb-3">Reservas y Cupos</h2>
      <p className="text-muted">Página en construcción (P3).</p>
    </div>
  );
}
