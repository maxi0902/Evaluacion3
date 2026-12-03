import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { destinoService, paqueteService } from '../api/entidadService';
import PaquetesPage from '../pages/PaquetesPage';

// Esta página usa DOS servicios, así que se mockean los dos.
vi.mock('../api/entidadService', () => ({
  paqueteService: {
    listar: vi.fn(),
    crear: vi.fn(),
    eliminar: vi.fn()
  },
  destinoService: {
    listar: vi.fn()
  },
}));

describe('PaquetesPage (CU-03)', () => {

  it('muestra los paquetes con su destino', async () => {

    paqueteService.listar.mockResolvedValue([
      {
        id: 1,
        titulo: 'Circuito W',
        dias: 5,
        precioPorPersona: 520000,
        cuposDisponibles: 10,
        destino: {
          id: 1,
          ciudad: 'Puerto Natales',
          pais: 'Chile'
        }
      },
    ]);

    destinoService.listar.mockResolvedValue([]);

    render(<PaquetesPage />);

    expect(await screen.findByText('Circuito W'))
      .toBeInTheDocument();

    expect(screen.getByText('Puerto Natales'))
      .toBeInTheDocument();
  });

  it('envía los números con Number() y el destino como objeto { id }', async () => {

    const user = userEvent.setup();

    paqueteService.listar.mockResolvedValue([]);

    destinoService.listar.mockResolvedValue([
      { id: 1, ciudad: 'Puerto Natales', pais: 'Chile' }
    ]);

    paqueteService.crear.mockResolvedValueOnce({ id: 3 });

    render(<PaquetesPage />);

    await screen.findByRole('option', {
      name: 'Puerto Natales, Chile'
    });

    await user.type(
      screen.getByLabelText(/Título/i), 'Ruta Austral'
    );

    await user.type(
      screen.getByLabelText(/Días/i), '6'
    );

    await user.type(
      screen.getByLabelText(/Precio/i), '450000'
    );

    await user.type(
      screen.getByLabelText(/Cupos/i), '12'
    );

    await user.selectOptions(
      screen.getByLabelText(/Destino/i), '1'
    );

    await user.click(
      screen.getByRole('button', { name: /Guardar Registro/i })
    );

    await waitFor(() =>
      expect(paqueteService.crear).toHaveBeenCalledWith({
        titulo: 'Ruta Austral',
        dias: 6,
        precioPorPersona: 450000,
        cuposDisponibles: 12,
        destino: { id: 1 },
      })
    );
  });

  it('muestra la alerta cuando el backend rechaza el paquete', async () => {

    const user = userEvent.setup();

    paqueteService.listar.mockResolvedValue([]);
    destinoService.listar.mockResolvedValue([]);

    paqueteService.crear.mockRejectedValueOnce(
      new Error('precioPorPersona: El precio mínimo es 1000')
    );

    render(<PaquetesPage />);

    await user.click(
      screen.getByRole('button', { name: /Guardar Registro/i })
    );

    expect(await screen.findByRole('alert'))
      .toHaveTextContent('El precio mínimo es 1000');
  });

});