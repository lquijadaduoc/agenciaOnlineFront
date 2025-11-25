import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import appointmentsService from '../../api/appointmentsService';
import publicService from '../../api/publicService';
import useToast from '../../hooks/useToast';

const CancelAppointment = () => {
  const { token } = useParams();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    let active = true;
    setLoading(true);
    publicService
      .getCancellationDetail(token)
      .then((data) => {
        if (active) setDetail(data);
      })
      .catch((err) => {
        console.error(err);
        if (active) setError('No se pudo recuperar la cita o el token es inválido.');
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [token]);

  const onCancel = async () => {
    if (!window.confirm('¿Confirmas cancelar esta cita?')) return;
    try {
      await appointmentsService.cancelAppointmentPublic(token);
      setSuccess(true);
      setError(null);
      addToast('Cita cancelada', 'success');
    } catch (err) {
      setError('No se pudo cancelar la cita. Verifica la política de cancelación.');
      addToast('No se pudo cancelar la cita', 'error');
    }
  };

  if (loading) return <div style={{ padding: 24 }}>Cargando información de la cita...</div>;
  if (success)
    return (
      <div style={{ padding: 24 }}>
        <h2>Cita cancelada</h2>
        <p>Se canceló la cita correctamente.</p>
        {detail?.professional?.contactEmail && (
          <p>Si necesitas reprogramar, contacta a {detail.professional.contactEmail}</p>
        )}
      </div>
    );

  return (
    <div style={{ padding: 24 }}>
      <h2>Cancelar cita</h2>
      {error && <div style={{ color: 'salmon', marginBottom: 12 }}>{error}</div>}
      {detail ? (
        <>
          <p><strong>Profesional:</strong> {detail.professional?.name}</p>
          <p><strong>Cliente:</strong> {detail.clientName}</p>
          <p><strong>Servicio:</strong> {detail.serviceName}</p>
          <p><strong>Fecha y hora:</strong> {detail.start}</p>
          {detail.cancellationPolicy && <p><strong>Política:</strong> {detail.cancellationPolicy}</p>}
          <button onClick={onCancel}>Confirmar cancelación</button>
        </>
      ) : (
        <p>No se encontró la cita para cancelar.</p>
      )}
    </div>
  );
};

export default CancelAppointment;
