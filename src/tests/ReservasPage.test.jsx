import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { clienteService, paqueteService, reservaService } from '../api/entidadService';
import ReservasPage from '../pages/ReservasPage';

// Esta pagina utiliza tres servicios.
vi.mock('../api/entidadService', () => ({
  reservaService: {
    listar: vi.fn(),
    crear: vi.fn(),
    cancelar: vi.fn()
  },
  clienteService: {
    listar: vi.fn()
  },
  paqueteService: {
    listar: vi.fn()
  },
}));

describe('ReservasPage (CU-04)', () => {

  it('lista las reservas con su estado', async () => {

    reservaService.listar.mockResolvedValue([
      {
        id: 1,
        fechaViaje: '2026-12-20',
        cantidadPasajeros: 2,
        totalPagar: 1040000,
        estado: 'CONFIRMADA',
        cliente: {
          id: 1,
          nombreCompleto: 'Matías Rojas'
        },
        paqueteTuristico: {
          id: 1,
          titulo: 'Circuito W',
          cuposDisponibles: 8
        },
      },
    ]);

    clienteService.listar.mockResolvedValue([]);
    paqueteService.listar.mockResolvedValue([]);

    render(<ReservasPage />);

    expect(await screen.findByText('Matías Rojas'))
      .toBeInTheDocument();

    expect(screen.getByText('CONFIRMADA'))
      .toBeInTheDocument();
  });

  it('muestra la alerta 400 cuando no hay cupos', async () => {

    const user = userEvent.setup();

    reservaService.listar.mockResolvedValue([]);

    clienteService.listar.mockResolvedValue([
      {
        id: 1,
        nombreCompleto: 'Matías Rojas'
      }
    ]);

    paqueteService.listar.mockResolvedValue([
      {
        id: 1,
        titulo: 'Circuito W',
        cuposDisponibles: 2
      }
    ]);

    reservaService.crear.mockRejectedValueOnce(
      new Error('Cupos insuficientes. Disponibles: 2')
    );

    render(<ReservasPage />);

    await screen.findByRole('option', {
      name: 'Matías Rojas'
    });

    await user.selectOptions(
      screen.getByLabelText(/Cliente/i), '1'
    );

    await user.selectOptions(
      screen.getByLabelText(/Paquete/i), '1'
    );

    await user.type(
      screen.getByLabelText(/pasajeros/i), '5'
    );

    await user.click(
      screen.getByRole('button', { name: /Reservar/i })
    );

    expect(await screen.findByRole('alert'))
      .toHaveTextContent('Cupos insuficientes');
  });

  it('cancela una reserva con PATCH y recarga', async () => {

    const user = userEvent.setup();

    reservaService.listar.mockResolvedValue([
      {
        id: 7,
        fechaViaje: '2026-12-20',
        cantidadPasajeros: 3,
        totalPagar: 1560000,
        estado: 'CONFIRMADA',
        cliente: {
          id: 1,
          nombreCompleto: 'Valentina Soto'
        },
        paqueteTuristico: {
          id: 1,
          titulo: 'Circuito W'
        },
      },
    ]);

    clienteService.listar.mockResolvedValue([]);
    paqueteService.listar.mockResolvedValue([]);

    reservaService.cancelar.mockResolvedValueOnce({
      id: 7,
      estado: 'CANCELADA'
    });

    render(<ReservasPage />);

    await user.click(
      await screen.findByRole('button', { name: /Cancelar/i })
    );

    expect(reservaService.cancelar)
      .toHaveBeenCalledWith(7);
  });

});