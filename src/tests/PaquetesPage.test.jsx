import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import PaquetesPage from '../pages/PaquetesPage';
import { paqueteService, destinoService } from '../api/entidadService';

vi.mock('../api/entidadService', () => ({
  paqueteService: { listar: vi.fn(), crear: vi.fn(), eliminar: vi.fn() },
  destinoService: { listar: vi.fn() }
}));

const destino = { id: 1, ciudad: 'Puerto Natales', pais: 'Chile' };
const paquete = { id: 3, titulo: 'Aventura Patagonia', dias: 3,
  precioPorPersona: 250000, cuposDisponibles: 5, destino };

async function completarFormulario() {
  await screen.findByRole('option', { name: 'Puerto Natales - Chile' });
  fireEvent.change(screen.getByLabelText('Título'), { target: { value: paquete.titulo } });
  fireEvent.change(screen.getByLabelText('Destino'), { target: { value: '1' } });
  fireEvent.change(screen.getByLabelText('Días'), { target: { value: '3' } });
  fireEvent.change(screen.getByLabelText('Precio por persona'), { target: { value: '250000' } });
  fireEvent.change(screen.getByLabelText('Cupos disponibles'), { target: { value: '5' } });
  fireEvent.click(screen.getByRole('button', { name: 'Guardar Registro' }));
}

describe('CU-03 Paquetes turísticos', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    destinoService.listar.mockResolvedValue([destino]);
    paqueteService.listar.mockResolvedValue([paquete]);
    paqueteService.crear.mockResolvedValue(paquete);
    paqueteService.eliminar.mockResolvedValue(undefined);
  });

  it('lista paquetes y carga los destinos en el selector', async () => {
    render(<PaquetesPage />);
    expect(await screen.findByRole('cell', { name: paquete.titulo })).toBeTruthy();
    expect(screen.getByRole('option', { name: 'Puerto Natales - Chile' })).toBeTruthy();
  });

  it('crea un paquete con datos numéricos y destino anidado', async () => {
    paqueteService.listar.mockResolvedValueOnce([]);
    render(<PaquetesPage />);
    await completarFormulario();
    await waitFor(() => expect(paqueteService.crear).toHaveBeenCalledWith({
      titulo: paquete.titulo, dias: 3, precioPorPersona: 250000,
      cuposDisponibles: 5, destino: { id: 1 }
    }));
    expect(await screen.findByRole('cell', { name: paquete.titulo })).toBeTruthy();
  });

  it('elimina un paquete y vuelve a cargar el listado', async () => {
    paqueteService.listar.mockResolvedValueOnce([paquete]).mockResolvedValueOnce([]);
    render(<PaquetesPage />);
    const fila = (await screen.findByRole('cell', { name: paquete.titulo })).closest('tr');
    fireEvent.click(within(fila).getByRole('button', { name: 'Eliminar' }));
    await waitFor(() => expect(paqueteService.eliminar).toHaveBeenCalledWith(3));
    expect(await screen.findByText('No hay paquetes registrados.')).toBeTruthy();
  });

  it('muestra la alerta cuando el servicio rechaza la creación', async () => {
    paqueteService.crear.mockRejectedValue(new Error('Destino no encontrado'));
    render(<PaquetesPage />);
    await completarFormulario();
    expect((await screen.findByRole('alert')).textContent).toContain('Destino no encontrado');
  });
});
