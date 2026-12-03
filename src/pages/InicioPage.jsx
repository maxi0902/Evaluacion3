import { Button, Card, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// ─────────────────────────────────────────────────────────────
// PORTADA (archivo de P1)
// Muestra los 4 módulos. Los datos de las tarjetas están en un arreglo
// y se dibujan con .map(): así se agrega un módulo sin repetir código.
// ─────────────────────────────────────────────────────────────
const MODULOS = [
  { ruta: '/destinos', titulo: 'Destinos', texto: 'CU-01 · Ciudades y destinos turísticos de la agencia.' },
  { ruta: '/clientes', titulo: 'Pasajeros', texto: 'CU-02 · Registro de clientes y pasajeros.' },
  { ruta: '/paquetes', titulo: 'Paquetes Turísticos', texto: 'CU-03 · Paquetes por destino, con tarifa y cupos.' },
  { ruta: '/reservas', titulo: 'Reservas y Cupos', texto: 'CU-04 · Reservas que descuentan cupos y se pueden cancelar.' },
];

export default function InicioPage() {
  return (
    <>
      <Card className="shadow-sm mb-4">
        <Card.Body className="p-4">
          <Card.Title as="h2">Nómada Austral · Panel de Gestión</Card.Title>
          <Card.Text className="text-muted mb-0">
            Aplicación React + Vite conectada a la API REST de Spring Boot (puerto 8081).
            Elige un módulo para gestionar sus registros.
          </Card.Text>
        </Card.Body>
      </Card>

      <Row xs={1} md={2} className="g-4 mb-4">
        {MODULOS.map((modulo) => (
          <Col key={modulo.ruta}>
            <Card className="h-100 shadow-sm">
              <Card.Body className="d-flex flex-column">
                <Card.Title>{modulo.titulo}</Card.Title>
                <Card.Text className="text-muted flex-grow-1">{modulo.texto}</Card.Text>
                <Button as={Link} to={modulo.ruta} variant="primary">
                  Ir a {modulo.titulo}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}
