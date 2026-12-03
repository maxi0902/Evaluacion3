import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import ReservasPage from '../pages/ReservasPage';
import { reservaService, clienteService, paqueteService } from '../api/entidadService';

vi.mock('../api/entidadService', () => ({
  reservaService: { listar: vi.fn(), crear: vi.fn(), cancelar: vi.fn() },
  clienteService: { listar: vi.fn() },
  paqueteService: { listar: vi.fn() }
}));

const cliente = { id: 1, nombreCompleto: 'Cliente de prueba' };
const paquete = { id: 3, titulo: 'Aventura Patagonia', precioPorPersona: 250000, cuposDisponibles: 5 };
const reserva = { id: 7, cliente, paqueteTuristico: paquete, fechaViaje: '2026-12-25',
  cantidadPasajeros: 2, totalPagar: 500000, estado: 'CONFIRMADA' };

async function reservar(cantidad) {
  await screen.findByRole('option', { name: cliente.nombreCompleto });
  fireEvent.change(screen.getByLabelText('Cliente'), { target: { value: '1' } });
  fireEvent.change(screen.getByLabelText('Paquete turístico'), { target: { value: '3' } });
  fireEvent.change(screen.getByLabelText('Fecha de viaje'), { target: { value: '2026-12-25' } });
  fireEvent.change(screen.getByLabelText('Cantidad de pasajeros'), { target: { value: String(cantidad) } });
  fireEvent.click(screen.getByRole('button', { name: 'Reservar' }));
}

function filaCupos() {
  return within(screen.getAllByRole('table')[0]).getByRole('row', { name: /Aventura Patagonia/ });
}

describe('CU-04 Reservas y cupos', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    clienteService.listar.mockResolvedValue([cliente]);
    paqueteService.listar.mockResolvedValue([paquete]);
    reservaService.listar.mockResolvedValue([]);
    reservaService.crear.mockResolvedValue(reserva);
    reservaService.cancelar.mockResolvedValue({ ...reserva, estado: 'CANCELADA' });
  });

  it('crea una reserva y refleja el descuento de cupos del servidor', async () => {
    paqueteService.listar.mockResolvedValueOnce([paquete])
      .mockResolvedValueOnce([{ ...paquete, cuposDisponibles: 3 }]);
    reservaService.listar.mockResolvedValueOnce([]).mockResolvedValueOnce([reserva]);
    render(<ReservasPage />);
    await reservar(2);
    await waitFor(() => expect(reservaService.crear).toHaveBeenCalledWith({
      cliente: { id: 1 }, paqueteTuristico: { id: 3 },
      fechaViaje: '2026-12-25', cantidadPasajeros: 2
    }));
    expect(await screen.findByText('CONFIRMADA')).toBeTruthy();
    expect(within(filaCupos()).getByRole('cell', { name: '3' })).toBeTruthy();
  });

  it('cancela una reserva y refleja la devolución de cupos', async () => {
    reservaService.listar.mockResolvedValueOnce([reserva])
      .mockResolvedValueOnce([{ ...reserva, estado: 'CANCELADA' }]);
    paqueteService.listar.mockResolvedValueOnce([{ ...paquete, cuposDisponibles: 3 }])
      .mockResolvedValueOnce([paquete]);
    render(<ReservasPage />);
    fireEvent.click(await screen.findByRole('button', { name: 'Cancelar' }));
    await waitFor(() => expect(reservaService.cancelar).toHaveBeenCalledWith(7));
    expect(await screen.findByText('CANCELADA')).toBeTruthy();
    expect(within(filaCupos()).getByRole('cell', { name: '5' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Cancelar' })).toBeNull();
  });

  it('muestra el error de negocio por cupos insuficientes', async () => {
    reservaService.crear.mockRejectedValue(new Error('Cupos insuficientes. Disponibles: 5'));
    render(<ReservasPage />);
    await reservar(10);
    expect((await screen.findByRole('alert')).textContent).toContain('Cupos insuficientes');
    expect(reservaService.crear).toHaveBeenCalledWith({
      cliente: { id: 1 }, paqueteTuristico: { id: 3 },
      fechaViaje: '2026-12-25', cantidadPasajeros: 10
    });
    expect(within(filaCupos()).getByRole('cell', { name: '5' })).toBeTruthy();
  });
});
