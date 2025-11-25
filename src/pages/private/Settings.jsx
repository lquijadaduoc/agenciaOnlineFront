import React from 'react';
import { useSettings, useUpdateSettings } from '../../hooks/useSettings';
import { useForm } from 'react-hook-form';
import useToast from '../../hooks/useToast';

const Settings = () => {
  const { data, isLoading } = useSettings();
  const update = useUpdateSettings();
  const { register, handleSubmit, reset } = useForm();
  const { addToast } = useToast();

  React.useEffect(() => { if (data) reset(data); }, [data]);

  const onSubmit = async (vals) => {
    try {
      await update.mutateAsync({
        ...vals,
        allow_public_booking: Boolean(vals.allow_public_booking),
        email_notification_enabled: Boolean(vals.email_notification_enabled)
      });
      addToast('Ajustes guardados', 'success');
    } catch (e) {
      addToast('Error al guardar ajustes', 'error');
    }
  };

  if (isLoading) return <div style={{ padding: 24 }}>Cargando...</div>;

  return (
    <div style={{ padding: 24 }}>
      <h2>Configuración</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 720, display: 'grid', gap: 12 }}>
        <div>
          <label>Permitir reserva pública</label>
          <input type="checkbox" {...register('allow_public_booking')} />
        </div>
        <div>
          <label>Días de antelación permitida (booking_advance_days)</label>
          <input type="number" {...register('booking_advance_days', { valueAsNumber: true })} />
        </div>
        <div>
          <label>Horas de política de cancelación (cancellation_policy_hours)</label>
          <input type="number" {...register('cancellation_policy_hours', { valueAsNumber: true })} />
        </div>
        <div>
          <label>Estado por defecto de cita (default_appointment_status)</label>
          <select {...register('default_appointment_status')}>
            <option value="SCHEDULED">Programada</option>
            <option value="PENDING">Pendiente</option>
          </select>
        </div>
        <div>
          <label>Notificaciones por email habilitadas</label>
          <input type="checkbox" {...register('email_notification_enabled')} />
        </div>
        <div>
          <label>Recordatorio antes de la cita (minutos)</label>
          <input type="number" {...register('reminder_time_before_appointment_minutes', { valueAsNumber: true })} />
        </div>
        <div>
          <label>Zona horaria</label>
          <input {...register('timezone')} />
        </div>
        <div>
          <label>Política de cancelación (texto)</label>
          <textarea {...register('cancellationPolicy')} />
        </div>
        <div>
          <button type="submit">Guardar ajustes</button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
