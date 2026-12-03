import { useEffect, useState } from 'react';
import { Badge, Button, Card, Col, Form, Row, Spinner, Table } from 'react-bootstrap';
import { paqueteService, destinoService } from '../api/entidadService';
import AlertaError from '../components/AlertaError';

const inicial = { titulo: '', dias: '', precioPorPersona: '', cuposDisponibles: '', destinoId: '' };
const moneda = (valor) => Number(valor).toLocaleString('es-CL', { style: 'currency', currency: 'CLP' });

// CU-03: gestión de paquetes asociados a un destino existente.
export default function PaquetesPage() {
  const [paquetes, setPaquetes] = useState([]);
  const [destinos, setDestinos] = useState([]);
  const [form, setForm] = useState(inicial);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);
  const [ocupado, setOcupado] = useState(false);

  // Cargar ambos recursos en paralelo para completar la tabla y el select.
  const cargar = async () => {
    setCargando(true);
    try {
      const [lista, lugares] = await Promise.all([paqueteService.listar(), destinoService.listar()]);
      setPaquetes(lista);
      setDestinos(lugares);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };
  useEffect(() => { cargar(); }, []);

  const cambiar = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const guardar = async (e) => {
    e.preventDefault();
    setError('');
    setOcupado(true);
    try {
      await paqueteService.crear({
        titulo: form.titulo.trim(),
        dias: Number(form.dias),
        precioPorPersona: Number(form.precioPorPersona),
        cuposDisponibles: Number(form.cuposDisponibles),
        destino: { id: Number(form.destinoId) }
      });
      setForm(inicial);
      await cargar();
    } catch (err) {
      setError(err.message);
    } finally {
      setOcupado(false);
    }
  };

  const eliminar = async (id) => {
    setError('');
    setOcupado(true);
    try {
      await paqueteService.eliminar(id);
      await cargar();
    } catch (err) {
      setError(err.message);
    } finally {
      setOcupado(false);
    }
  };

  return (
    <div>
      <h2 className="mb-3">Paquetes Turísticos</h2>
      <AlertaError mensaje={error} onClose={() => setError('')} />
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Nuevo paquete turístico</Card.Title>
          <Form onSubmit={guardar}>
            <Row className="g-3 mb-3">
              <Col md={6}><Form.Group controlId="paq-titulo"><Form.Label>Título</Form.Label><Form.Control name="titulo" value={form.titulo} onChange={cambiar} required /></Form.Group></Col>
              <Col md={6}><Form.Group controlId="paq-destino"><Form.Label>Destino</Form.Label><Form.Select name="destinoId" value={form.destinoId} onChange={cambiar} required><option value="">Seleccione un destino</option>{destinos.map(d => <option key={d.id} value={d.id}>{d.ciudad} - {d.pais}</option>)}</Form.Select></Form.Group></Col>
              <Col md={4}><Form.Group controlId="paq-dias"><Form.Label>Días</Form.Label><Form.Control name="dias" type="number" min={1} step={1} value={form.dias} onChange={cambiar} required /></Form.Group></Col>
              <Col md={4}><Form.Group controlId="paq-precio"><Form.Label>Precio por persona</Form.Label><Form.Control name="precioPorPersona" type="number" min={1000} step="any" value={form.precioPorPersona} onChange={cambiar} required /></Form.Group></Col>
              <Col md={4}><Form.Group controlId="paq-cupos"><Form.Label>Cupos disponibles</Form.Label><Form.Control name="cuposDisponibles" type="number" min={0} step={1} value={form.cuposDisponibles} onChange={cambiar} required /></Form.Group></Col>
            </Row>
            <Button type="submit" disabled={ocupado || cargando || !destinos.length}>Guardar Registro</Button>
          </Form>
        </Card.Body>
      </Card>
      <h3 className="h5">Listado de paquetes</h3>
      {cargando ? <Spinner animation="border" role="status"><span className="visually-hidden">Cargando...</span></Spinner> : (
        <Table striped bordered hover responsive>
          <thead><tr><th>ID</th><th>Título</th><th>Destino</th><th>Días</th><th>Precio</th><th>Cupos</th><th>Acciones</th></tr></thead>
          <tbody>
            {paquetes.map(p => <tr key={p.id}><td>{p.id}</td><td>{p.titulo}</td><td>{p.destino?.ciudad ?? '—'}</td><td>{p.dias}</td><td>{moneda(p.precioPorPersona)}</td><td><Badge bg={p.cuposDisponibles > 0 ? 'success' : 'secondary'}>{p.cuposDisponibles}</Badge></td><td><Button variant="danger" size="sm" disabled={ocupado} onClick={() => eliminar(p.id)}>Eliminar</Button></td></tr>)}
            {!paquetes.length && <tr><td colSpan={7} className="text-center text-muted">No hay paquetes registrados.</td></tr>}
          </tbody>
        </Table>
      )}
    </div>
  );
}
