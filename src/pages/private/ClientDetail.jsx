import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import useClientDetail from '../../hooks/useClientDetail';
import { useUpdateClient } from '../../hooks/useClients';
import useToast from '../../hooks/useToast';

const ClientDetail = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useClientDetail(id);
  const update = useUpdateClient();
  const [notes, setNotes] = useState('');
  const { addToast } = useToast();

  useEffect(() => {
    if (data?.notes) setNotes(data.notes);
  }, [data?.notes]);

  if (isLoading) return <div style={{ padding: 24 }}>Cargando...</div>;
  if (error) return <div style={{ padding: 24 }}>Error al cargar cliente</div>;
  if (!data) return <div style={{ padding: 24 }}>No encontrado</div>;

  const onSaveNotes = async () => {
    try {
      await update.mutateAsync({ id, payload: { notes } });
      addToast('Notas guardadas', 'success');
    } catch (e) {
      addToast('No se pudieron guardar las notas', 'error');
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>{data.name}</h2>
      <p>Email: {data.email}</p>
      <p>Teléfono: {data.phone}</p>
      <div style={{ marginTop: 12 }}>
        <h4>Historial de citas</h4>
        {data.appointments?.length ? (
          <ul>
            {data.appointments.map((apt) => (
              <li key={apt.id}>{apt.start} - {apt.serviceName} ({apt.status})</li>
            ))}
          </ul>
        ) : (
          <div>Sin citas registradas.</div>
        )}
      </div>
      <div style={{ marginTop: 16 }}>
        <h4>Notas internas</h4>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} style={{ width: '100%', minHeight: 100 }} />
        <div style={{ marginTop: 8 }}>
          <button onClick={onSaveNotes} disabled={update.isLoading}>Guardar notas</button>
        </div>
      </div>
    </div>
  );
};

export default ClientDetail;
