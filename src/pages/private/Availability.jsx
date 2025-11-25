import React from 'react';
import { useBlocks, useCreateBlock } from '../../hooks/useAvailability';
import Table from '../../components/ui/Table';
import { useForm } from 'react-hook-form';
import useToast from '../../hooks/useToast';

const Availability = () => {
  const { data, isLoading } = useBlocks();
  const create = useCreateBlock();
  const { register, handleSubmit, reset, watch } = useForm({ defaultValues: { type: 'recurring' } });
  const { addToast } = useToast();

  const onSubmit = async (vals) => {
    try {
      await create.mutateAsync(vals);
      reset({ type: 'recurring' });
      addToast('Bloque creado', 'success');
    } catch (e) {
      addToast('No se pudo crear el bloque', 'error');
    }
  };

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'type', title: 'Tipo' },
    { key: 'dayOfWeek', title: 'Día', render: (r) => r.dayOfWeek ?? '-' },
    { key: 'date', title: 'Fecha', render: (r) => r.date || '-' },
    { key: 'start', title: 'Inicio' },
    { key: 'end', title: 'Fin' }
  ];

  return (
    <div style={{ padding: 24 }}>
      <h2>Disponibilidad</h2>
      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ flex: 1 }}>
          <Table columns={columns} data={data || []} loading={isLoading} />
        </div>
        <div style={{ width: 360 }}>
          <div className="card">
            <h4>Nuevo bloque</h4>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div style={{ marginBottom: 8 }}>
                <label>Tipo</label>
                <div style={{ display: 'flex', gap: 12 }}>
                  <label><input type="radio" value="recurring" {...register('type')} /> Recurrente</label>
                  <label><input type="radio" value="exception" {...register('type')} /> Excepción</label>
                </div>
              </div>
              {watch('type') === 'recurring' ? (
                <div style={{ marginBottom: 8 }}>
                  <label>Día de la semana</label>
                  <select {...register('dayOfWeek', { required: true })}>
                    <option value="">Selecciona</option>
                    <option value="1">Lunes</option>
                    <option value="2">Martes</option>
                    <option value="3">Miércoles</option>
                    <option value="4">Jueves</option>
                    <option value="5">Viernes</option>
                    <option value="6">Sábado</option>
                    <option value="0">Domingo</option>
                  </select>
                </div>
              ) : (
                <div style={{ marginBottom: 8 }}>
                  <label>Fecha específica (bloqueo/excepción)</label>
                  <input type="date" {...register('date', { required: true })} />
                </div>
              )}
              <div style={{ marginBottom: 8 }}>
                <label>Inicio</label>
                <input type="datetime-local" {...register('start', { required: true })} />
              </div>
              <div style={{ marginBottom: 8 }}>
                <label>Fin</label>
                <input type="datetime-local" {...register('end', { required: true })} />
              </div>
              <div>
                <button type="submit">Crear</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Availability;
