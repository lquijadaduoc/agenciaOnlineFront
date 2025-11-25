import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import Table from '../../components/ui/Table';
import { useAppointments } from '../../hooks/useAppointments';
import * as appointmentsService from '../../api/appointmentsService';
import useToast from '../../hooks/useToast';

const defaultFilters = { status: '', client: '', service: '', dateFrom: '', dateTo: '' };

const AppointmentsList = () => {
  const [filters, setFilters] = useState(defaultFilters);
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { data, isLoading, error, refetch } = useAppointments(filters);

  const cancelMutation = useMutation((id) => appointmentsService.cancelAppointment(id), {
    onSuccess: () => {
      addToast('Cita cancelada', 'success');
      refetch();
    },
    onError: () => addToast('No se pudo cancelar', 'error')
  });
  const completeMutation = useMutation((id) => appointmentsService.completeAppointment(id), {
    onSuccess: () => {
      addToast('Cita marcada como completada', 'success');
      refetch();
    },
    onError: () => addToast('No se pudo actualizar la cita', 'error')
  });

  const items = data || [];

  const columns = useMemo(() => [
    { key: 'id', title: 'ID' },
    { key: 'clientName', title: 'Cliente' },
    { key: 'serviceName', title: 'Servicio' },
    { key: 'start', title: 'Fecha' },
    { key: 'status', title: 'Estado' },
    {
      key: 'actions',
      title: 'Acciones',
      render: (row) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => navigate(`/appointments/${row.id}`)}>Ver</button>
          <button onClick={() => navigate(`/appointments/${row.id}`)}>Editar</button>
          <button disabled={cancelMutation.isLoading} onClick={() => cancelMutation.mutate(row.id)}>Cancelar</button>
          <button disabled={completeMutation.isLoading} onClick={() => completeMutation.mutate(row.id)}>Completada</button>
        </div>
      )
    }
  ], [navigate, cancelMutation.isLoading, completeMutation.isLoading]);

  const onChangeFilter = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const onReset = () => setFilters({ ...defaultFilters });

  return (
    <div style={{ padding: 24 }}>
      <h2>Citas</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 12, marginBottom: 12 }}>
        <div>
          <label>Estado</label>
          <select value={filters.status} onChange={(e) => onChangeFilter('status', e.target.value)}>
            <option value="">Todos</option>
            <option value="SCHEDULED">Programada</option>
            <option value="CANCELLED">Cancelada</option>
            <option value="COMPLETED">Completada</option>
          </select>
        </div>
        <div>
          <label>Cliente</label>
          <input value={filters.client} onChange={(e) => onChangeFilter('client', e.target.value)} placeholder="Nombre o email" />
        </div>
        <div>
          <label>Servicio</label>
          <input value={filters.service} onChange={(e) => onChangeFilter('service', e.target.value)} placeholder="Servicio" />
        </div>
        <div>
          <label>Fecha desde</label>
          <input type="date" value={filters.dateFrom} onChange={(e) => onChangeFilter('dateFrom', e.target.value)} />
        </div>
        <div>
          <label>Fecha hasta</label>
          <input type="date" value={filters.dateTo} onChange={(e) => onChangeFilter('dateTo', e.target.value)} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => refetch()}>Filtrar</button>
        <button onClick={onReset} type="button">Limpiar</button>
      </div>

      {error && <div>Error cargando citas</div>}
      <Table columns={columns} data={items} loading={isLoading} />
    </div>
  );
};

export default AppointmentsList;
