// ─────────────────────────────────────────────────────────────
// CU-03 · PAQUETES TURÍSTICOS          RESPONSABLE: P3
// Ruta: /paquetes · Servicios: paqueteService + destinoService · API: /api/v1/paquetes
//
// QUÉ HAY QUE HACER (paso a paso en GUIA-EQUIPO.md, sección P3):
//  1. Partir desde CrudEntidadPage.jsx (ejemplo del profe).
//  2. Cargar paquetes Y destinos con Promise.all (los destinos llenan el select).
//  3. Formulario (label → atributo JSON):
//       Título → titulo*   Días → dias* (mín. 1)   Precio por persona → precioPorPersona* (mín. 1000)
//       Cupos disponibles → cuposDisponibles* (mín. 0)   Destino → destino: { id }*  (<Form.Select>)
//  4. Enviar los números con Number() y el destino como OBJETO: destino: { id: Number(destinoId) }
//  5. Tabla: ID, Título, Destino, Días, Precio, Cupos, Acciones ("Eliminar").
//  6. Botón del formulario: "Guardar Registro".
// ─────────────────────────────────────────────────────────────

export default function PaquetesPage() {
  return (
    <div>
      <h2 className="mb-3">Paquetes Turísticos</h2>
      <p className="text-muted">Página en construcción (P3).</p>
    </div>
  );
}
