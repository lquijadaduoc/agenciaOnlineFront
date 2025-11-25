import React, { useMemo, useState, useCallback } from 'react';
import Table from '../../components/ui/Table';
import { useClients, useCreateClient, useUpdateClient } from '../../hooks/useClients';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import useToast from '../../hooks/useToast';

const ClientsList = () => {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { data, isLoading } = useClients({ q: search });
  const create = useCreateClient();
  const update = useUpdateClient();
  const { register, handleSubmit, reset, setValue } = useForm();
  const [editing, setEditing] = useState(null);
  const { addToast } = useToast();

  const onEdit = useCallback((row) => {
    setEditing(row);
    setValue('name', row.name);
    setValue('email', row.email);
    setValue('phone', row.phone);
    setValue('notes', row.notes);
  }, [setValue]);

  const columns = useMemo(() => [
    { key: 'id', title: 'ID' },
    { key: 'name', title: 'Nombre' },
    { key: 'email', title: 'Email' },
    { key: 'phone', title: 'Teléfono' },
    {
      key: 'actions',
      title: 'Acciones',
      render: (row) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => navigate(`/clients/${row.id}`)}>Ver</button>
          <button onClick={() => onEdit(row)}>Editar</button>
        </div>
      )
    }
  ], [navigate, onEdit]);

  const onSubmit = async (vals) => {
    try {
      if (editing) await update.mutateAsync({ id: editing.id, payload: vals });
      else await create.mutateAsync(vals);
      reset();
      setEditing(null);
      addToast('Cliente guardado', 'success');
    } catch (e) {
      addToast('Error guardando cliente', 'error');
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Clientes</h2>
      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="Buscar por nombre o email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', maxWidth: 320 }}
        />
      </div>
      <Table columns={columns} data={data || []} loading={isLoading} />

      <div style={{ marginTop: 18, maxWidth: 520 }}>
        <div className="card">
          <h4>{editing ? 'Editar cliente' : 'Nuevo cliente'}</h4>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div style={{ marginBottom: 8 }}>
              <label>Nombre</label>
              <input {...register('name', { required: true })} />
            </div>
            <div style={{ marginBottom: 8 }}>
              <label>Email</label>
              <input type="email" {...register('email', { required: true })} />
            </div>
            <div style={{ marginBottom: 8 }}>
              <label>Teléfono</label>
              <input {...register('phone')} />
            </div>
            <div style={{ marginBottom: 8 }}>
              <label>Notas internas</label>
              <textarea {...register('notes')} />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit">Guardar</button>
              <button type="button" onClick={() => { reset(); setEditing(null); }}>Limpiar</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ClientsList;
