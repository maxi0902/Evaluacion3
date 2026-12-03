import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { clienteService } from '../api/entidadService';
import ClientesPage from '../pages/ClientesPage';

vi.mock('../api/entidadService', () => ({
  clienteService: {
    listar: vi.fn(),
    crear: vi.fn(),
    eliminar: vi.fn()
  },
}));

describe('ClientesPage (CU-02)', () => {

  it('muestra los pasajeros que entrega el backend', async () => {

    clienteService.listar.mockResolvedValueOnce([
      {
        id: 1,
        nombreCompleto: 'Matías Rojas',
        email: 'matias@email.cl',
        telefono: '+56911223344',
        documentoIdentidad: '19.234.567-8'
      },
    ]);

    render(<ClientesPage />);

    expect(await screen.findByText('Matías Rojas'))
      .toBeInTheDocument();

    expect(screen.getByText('matias@email.cl'))
      .toBeInTheDocument();
  });

  it('muestra la alerta si el email no es válido', async () => {

    const user = userEvent.setup();

    clienteService.listar.mockResolvedValueOnce([]);

    clienteService.crear.mockRejectedValueOnce(
      new Error('email: Formato de correo electrónico inválido')
    );

    render(<ClientesPage />);

    await user.type(
      screen.getByLabelText(/Email/i),
      'correo-malo'
    );

    await user.click(
      screen.getByRole('button', { name: /Guardar Registro/i })
    );

    expect(await screen.findByRole('alert'))
      .toHaveTextContent('Formato de correo electrónico inválido');
  });

});