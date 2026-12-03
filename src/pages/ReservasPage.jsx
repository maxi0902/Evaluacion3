import { useEffect, useState } from 'react';
import { Badge, Button, Card, Col, Form, Row, Spinner, Table } from 'react-bootstrap';
import { reservaService, clienteService, paqueteService } from '../api/entidadService';
import AlertaError from '../components/AlertaError';

const inicial = { clienteId: '', paqueteId: '', fechaViaje: '', cantidadPasajeros: '' };
const moneda = (valor) => Number(valor).toLocaleString('es-CL', { style: 'currency', currency: 'CLP' });

// CU-04: el backend controla cupos, total y estado de la reserva.
export default function ReservasPage() {
  const [reservas, setReservas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [paquetes, setPaquetes] = useState([]);
  const [form, setForm] = useState(inicial);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);
  const [ocupado, setOcupado] = useState(false);

  const cargar = async () => {
    setCargando(true);
    try {
      const [lista, pasajeros, catalogo] = await Promise.all([reservaService.listar(), clienteService.listar(), paqueteService.listar()]);
      setReservas(lista);
      setClientes(pasajeros);
      setPaquetes(catalogo);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };
  useEffect(() => { cargar(); }, []);

  const cambiar = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const seleccionado = paquetes.find(p => p.id === Number(form.paqueteId));

  const reservar = async (e) => {
    e.preventDefault();
    setError('');
    setOcupado(true);
    try {
      // No limitar la cantidad al cupo desde el formulario: el backend valida
      // la regla de negocio y devuelve HTTP 400 cuando no hay suficientes cupos.
      await reservaService.crear({
        cliente: { id: Number(form.clienteId) },
        paqueteTuristico: { id: Number(form.paqueteId) },
        fechaViaje: form.fechaViaje,
        cantidadPasajeros: Number(form.cantidadPasajeros)
      });
      setForm(inicial);
      await cargar();
    } catch (err) {
      setError(err.message);
    } finally {
      setOcupado(false);
    }
  };

  const cancelar = async (id) => {
    setError('');
    setOcupado(true);
    try {
      await reservaService.cancelar(id);
      await cargar();
    } catch (err) {
      setError(err.message);
    } finally {
      setOcupado(false);
    }
  };

  return (
    <div>
      <h2 className="mb-3">Reservas y Cupos</h2>
      <AlertaError mensaje={error} onClose={() => setError('')} />
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Nueva reserva</Card.Title>
          <Form onSubmit={reservar}>
            <Row className="g-3 mb-3">
              <Col md={6}><Form.Group controlId="res-cliente"><Form.Label>Cliente</Form.Label><Form.Select name="clienteId" value={form.clienteId} onChange={cambiar} required><option value="">Seleccione un cliente</option>{clientes.map(c => <option key={c.id} value={c.id}>{c.nombreCompleto}</option>)}</Form.Select></Form.Group></Col>
              <Col md={6}><Form.Group controlId="res-paquete"><Form.Label>Paquete turístico</Form.Label><Form.Select name="paqueteId" value={form.paqueteId} onChange={cambiar} required><option value="">Seleccione un paquete</option>{paquetes.map(p => <option key={p.id} value={p.id}>{p.titulo} ({p.cuposDisponibles} cupos)</option>)}</Form.Select></Form.Group></Col>
              <Col md={6}><Form.Group controlId="res-fecha"><Form.Label>Fecha de viaje</Form.Label><Form.Control name="fechaViaje" type="date" value={form.fechaViaje} onChange={cambiar} required /></Form.Group></Col>
              <Col md={6}><Form.Group controlId="res-cantidad"><Form.Label>Cantidad de pasajeros</Form.Label><Form.Control name="cantidadPasajeros" type="number" min={1} step={1} value={form.cantidadPasajeros} onChange={cambiar} required /></Form.Group></Col>
            </Row>
            {seleccionado && <p className="mb-3">Cupos disponibles: <strong>{seleccionado.cuposDisponibles}</strong> · Total estimado: <strong>{moneda(seleccionado.precioPorPersona * Number(form.cantidadPasajeros))}</strong></p>}
            <Button type="submit" disabled={ocupado || cargando || !clientes.length || !paquetes.length}>Reservar</Button>
          </Form>
        </Card.Body>
      </Card>
      <h3 className="h5">Cupos actuales por paquete</h3>
      {cargando ? <Spinner animation="border" role="status"><span className="visually-hidden">Cargando...</span></Spinner> : (
        <>
          <Table striped bordered responsive>
            <thead><tr><th>Paquete</th><th>Cupos disponibles</th></tr></thead>
            <tbody>{paquetes.map(p => <tr key={p.id}><td>{p.titulo}</td><td>{p.cuposDisponibles}</td></tr>)}{!paquetes.length && <tr><td colSpan={2}>No hay paquetes.</td></tr>}</tbody>
          </Table>
          <h3 className="h5 mt-4">Listado de reservas</h3>
          <Table striped bordered hover responsive>
            <thead><tr><th>ID</th><th>Cliente</th><th>Paquete</th><th>Fecha</th><th>Pasajeros</th><th>Total</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody>
              {reservas.map(r => <tr key={r.id}><td>{r.id}</td><td>{r.cliente?.nombreCompleto}</td><td>{r.paqueteTuristico?.titulo}</td><td>{r.fechaViaje}</td><td>{r.cantidadPasajeros}</td><td>{moneda(r.totalPagar)}</td><td><Badge bg={r.estado === 'CONFIRMADA' ? 'success' : 'secondary'}>{r.estado}</Badge></td><td>{r.estado === 'CONFIRMADA' ? <Button variant="danger" size="sm" disabled={ocupado} onClick={() => cancelar(r.id)}>Cancelar</Button> : '—'}</td></tr>)}
              {!reservas.length && <tr><td colSpan={8} className="text-center text-muted">No hay reservas registradas.</td></tr>}
            </tbody>
          </Table>
        </>
      )}
    </div>
  );
}
