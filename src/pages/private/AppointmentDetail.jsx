import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppointment, useUpdateAppointment } from '../../hooks/useAppointment';
import * as appointmentsService from '../../api/appointmentsService';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import useToast from '../../hooks/useToast';

const AppointmentDetail = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useAppointment(id);
  const update = useUpdateAppointment(id);
  const qc = useQueryClient();
  const [notes, setNotes] = useState('');
  const { addToast } = useToast();

  useEffect(() => {
    if (data?.notes) setNotes(data.notes);
  }, [data?.notes]);

  const cancelMutation = useMutation(() => appointmentsService.cancelAppointment(id), {
    onSuccess: () => {
      qc.invalidateQueries(['appointments','detail', id]);
      addToast('Cita cancelada', 'success');
    },
    onError: () => addToast('No se pudo cancelar', 'error')
  });
  const completeMutation = useMutation(() => appointmentsService.completeAppointment(id), {
    onSuccess: () => {
      qc.invalidateQueries(['appointments','detail', id]);
      addToast('Cita completada', 'success');
    },
    onError: () => addToast('No se pudo actualizar', 'error')
  });

  const onSave = async () => {
    try {
      await update.mutateAsync({ notes });
      addToast('Cita actualizada', 'success');
    } catch (e) {
      addToast('Error al guardar', 'error');
    }
  };

  if (isLoading) return <div style={{ padding: 24 }}>Cargando...</div>;
  if (error) return <div style={{ padding: 24 }}>Error al cargar cita</div>;
  if (!data) return <div style={{ padding: 24 }}>Cita no encontrada</div>;

  return (
    <div style={{ padding: 24 }}>
      <h2>Detalle cita {data.id}</h2>
      <div>
        <strong>Cliente:</strong> {data.clientName}
      </div>
      <div>
        <strong>Fecha:</strong> {data.start}
      </div>
      <div>
        <strong>Estado:</strong> {data.status}
      </div>
      <div>
        <strong>Servicio:</strong> {data.serviceName}
      </div>
      <div style={{ marginTop: 12 }}>
        <label>Notas</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} style={{ width: '100%', minHeight: 120 }} />
      </div>
      <div style={{ marginTop: 12 }}>
        <button onClick={onSave}>Guardar</button>
        <button onClick={() => cancelMutation.mutate()} disabled={cancelMutation.isLoading} style={{ marginLeft: 8 }}>
          Cancelar cita
        </button>
        <button onClick={() => completeMutation.mutate()} disabled={completeMutation.isLoading} style={{ marginLeft: 8 }}>
          Marcar completada
        </button>
      </div>
    </div>
  );
};

export default AppointmentDetail;
