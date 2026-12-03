import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { destinoService } from '../api/entidadService';
import DestinosPage from '../pages/DestinosPage';

// Reemplaza el servicio real por funciones falsas: el test no necesita backend.
vi.mock('../api/entidadService', () => ({
  destinoService: {
    listar: vi.fn(),
    crear: vi.fn(),
    eliminar: vi.fn()
  },
}));

describe('DestinosPage (CU-01)', () => {

  it('muestra los destinos que entrega el backend', async () => {
    destinoService.listar.mockResolvedValueOnce([
      {
        id: 1,
        ciudad: 'Puerto Natales',
        pais: 'Chile',
        descripcion: 'Torres del Paine'
      },
    ]);

    render(<DestinosPage />);

    expect(await screen.findByText('Puerto Natales')).toBeInTheDocument();
    expect(screen.getByText('Torres del Paine')).toBeInTheDocument();
  });

  it('envía el formulario y recarga la tabla', async () => {
    const user = userEvent.setup();

    destinoService.listar
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        {
          id: 3,
          ciudad: 'Pucón',
          pais: 'Chile',
          descripcion: 'Volcán Villarrica'
        }
      ]);

    destinoService.crear.mockResolvedValueOnce({ id: 3 });

    render(<DestinosPage />);

    await user.type(screen.getByLabelText(/Ciudad/i), 'Pucón');
    await user.type(screen.getByLabelText(/País/i), 'Chile');
    await user.type(screen.getByLabelText(/Descripción/i), 'Volcán Villarrica');

    await user.click(
      screen.getByRole('button', { name: /Guardar Registro/i })
    );

    await waitFor(() =>
      expect(destinoService.crear).toHaveBeenCalledTimes(1)
    );

    expect(await screen.findByText('Pucón')).toBeInTheDocument();
  });

  it('muestra la alerta cuando el backend rechaza los datos', async () => {
    const user = userEvent.setup();

    destinoService.listar.mockResolvedValueOnce([]);

    destinoService.crear.mockRejectedValueOnce(
      new Error('ciudad: El nombre de la ciudad es obligatorio')
    );

    render(<DestinosPage />);

    await user.click(
      screen.getByRole('button', { name: /Guardar Registro/i })
    );

    expect(await screen.findByRole('alert'))
      .toHaveTextContent('El nombre de la ciudad es obligatorio');
  });

});