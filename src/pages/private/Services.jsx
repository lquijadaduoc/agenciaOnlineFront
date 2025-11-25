import React, { useState } from 'react';
import { useServices, useCreateService, useUpdateService, useDeleteService } from '../../hooks/useServices';
import Table from '../../components/ui/Table';
import { useForm } from 'react-hook-form';
import useToast from '../../hooks/useToast';

const Services = () => {
  const { data, isLoading } = useServices();
  const create = useCreateService();
  const update = useUpdateService();
  const del = useDeleteService();
  const { register, handleSubmit, reset } = useForm({ defaultValues: { active: true } });
  const [editing, setEditing] = useState(null);
  const { addToast } = useToast();

  const onSubmit = async (vals) => {
    try {
      if (editing) {
        await update.mutateAsync({ id: editing.id, payload: vals });
      } else {
        await create.mutateAsync(vals);
      }
      reset({ active: true });
      setEditing(null);
      addToast('Servicio guardado', 'success');
    } catch (e) {
      addToast('Error al guardar servicio', 'error');
    }
  };

  const onEdit = (row) => {
    setEditing(row);
    reset({ name: row.name, duration: row.duration, price: row.price, description: row.description, active: row.active });
  };

  const onDelete = async (id) => {
    if (!confirm('Confirma eliminar servicio?')) return;
    try {
      await del.mutateAsync(id);
      addToast('Servicio eliminado', 'success');
    } catch (e) {
      addToast('No se pudo eliminar', 'error');
    }
  };

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'name', title: 'Nombre' },
    { key: 'duration', title: 'Duración' },
    { key: 'price', title: 'Precio' },
    { key: 'active', title: 'Activo', render: (r) => (r.active ? 'Sí' : 'No') },
    {
      key: 'actions',
      title: 'Acciones',
      render: (r) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => onEdit(r)}>Editar</button>
          <button onClick={() => onDelete(r.id)}>Eliminar</button>
        </div>
      )
    }
  ];

  return (
    <div style={{ padding: 24 }}>
      <h2>Servicios</h2>
      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ flex: 1 }}>
          <Table columns={columns} data={data || []} loading={isLoading} />
        </div>
        <div style={{ width: 360 }}>
          <div className="card">
            <h4>{editing ? 'Editar servicio' : 'Nuevo servicio'}</h4>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div style={{ marginBottom: 8 }}>
                <label>Nombre</label>
                <input {...register('name', { required: true })} />
              </div>
              <div style={{ marginBottom: 8 }}>
                <label>Descripción</label>
                <textarea {...register('description')} />
              </div>
              <div style={{ marginBottom: 8 }}>
                <label>Duración (min)</label>
                <input type="number" {...register('duration', { valueAsNumber: true, min: 1 })} />
              </div>
              <div style={{ marginBottom: 8 }}>
                <label>Precio</label>
                <input type="number" step="0.01" {...register('price', { valueAsNumber: true, min: 0 })} />
              </div>
              <div style={{ marginBottom: 8 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <input type="checkbox" {...register('active')} />
                  Servicio activo (publicable)
                </label>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="submit">Guardar</button>
                <button type="button" onClick={() => { reset({ active: true }); setEditing(null); }}>Limpiar</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
