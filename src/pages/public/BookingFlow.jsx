import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import publicService from '../../api/publicService';
import useToast from '../../hooks/useToast';

const StepHeader = ({ step, title }) => (
  <div style={{ marginBottom: 12 }}>
    <div style={{ color: '#94a3b8', fontSize: 12 }}>Paso {step}</div>
    <h3 style={{ margin: 0 }}>{title}</h3>
  </div>
);

const BookingFlow = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const preselectedServiceId = searchParams.get('service');
  const { addToast } = useToast();

  const [selectedServiceId, setSelectedServiceId] = useState(preselectedServiceId || null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [clientData, setClientData] = useState({ name: '', email: '', phone: '', notes: '' });

  const servicesQuery = useQuery(['public','services', slug], () => publicService.listPublicServices(slug));
  const slotsQuery = useQuery(
    ['public','slots', slug, selectedServiceId, selectedDate],
    () => publicService.listPublicSlots(slug, { serviceId: selectedServiceId, date: selectedDate }),
    { enabled: !!selectedServiceId && !!selectedDate }
  );

  const bookingMutation = useMutation((payload) => publicService.createPublicAppointment(slug, payload));

  const selectedService = useMemo(
    () => servicesQuery.data?.find((svc) => String(svc.id) === String(selectedServiceId)),
    [selectedServiceId, servicesQuery.data]
  );

  const onConfirm = async () => {
    if (!selectedServiceId || !selectedDate || !selectedSlot) return;
    try {
      const resp = await bookingMutation.mutateAsync({
        serviceId: selectedServiceId,
        slotId: selectedSlot.id,
        start: selectedSlot.start,
        clientName: clientData.name,
        clientEmail: clientData.email,
        clientPhone: clientData.phone,
        notes: clientData.notes
      });
      addToast('Reserva confirmada', 'success');
      navigate(`/p/${slug}/book?success=1&appointmentId=${resp.id || ''}`, { replace: true, state: { confirmation: resp } });
    } catch (err) {
      console.error(err);
      addToast('No se pudo confirmar la reserva', 'error');
    }
  };

  if (bookingMutation.isSuccess) {
    const conf = bookingMutation.data || {};
    return (
      <div style={{ padding: 24 }}>
        <h2>Reserva confirmada</h2>
        <p>Tu cita quedó registrada correctamente.</p>
        <div className="card" style={{ marginTop: 12, maxWidth: 520 }}>
          <p><strong>Servicio:</strong> {conf.serviceName || selectedService?.name}</p>
          <p><strong>Fecha:</strong> {conf.start || selectedSlot?.start}</p>
          <p><strong>Profesional:</strong> {conf.professionalName || slug}</p>
          <p><strong>Contacto:</strong> {conf.contactEmail || conf.contactPhone || 'Pendiente'}</p>
        </div>
        <button style={{ marginTop: 16 }} onClick={() => navigate(`/p/${slug}`)}>Volver al perfil</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 24, maxWidth: 780, margin: '0 auto' }}>
      <h2>Reserva con {slug}</h2>

      <section style={{ marginTop: 18 }}>
        <StepHeader step={1} title="Selecciona un servicio" />
        {servicesQuery.isLoading && <div>Cargando servicios...</div>}
        {servicesQuery.data && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
            {servicesQuery.data.map((svc) => (
              <div
                key={svc.id}
                className="card"
                onClick={() => setSelectedServiceId(svc.id)}
                style={{
                  border: String(selectedServiceId) === String(svc.id) ? '1px solid var(--accent)' : '1px solid rgba(255,255,255,0.05)',
                  cursor: 'pointer'
                }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ margin: 0 }}>{svc.name}</h4>
                  <span>{svc.duration} min</span>
                </div>
                <p style={{ color: '#94a3b8' }}>{svc.description || 'Sin descripción'}</p>
                <div style={{ fontWeight: 600 }}>${svc.price}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {selectedService && (
        <section style={{ marginTop: 18 }}>
          <StepHeader step={2} title="Elige una fecha" />
          <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
        </section>
      )}

      {selectedDate && (
        <section style={{ marginTop: 18 }}>
          <StepHeader step={3} title="Selecciona un horario disponible" />
          {slotsQuery.isLoading && <div>Cargando horarios...</div>}
          {slotsQuery.data && slotsQuery.data.length === 0 && <div>No hay horarios disponibles para esta fecha.</div>}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {slotsQuery.data?.map((slot) => (
              <button
                key={slot.id || slot.start}
                className="btn btn-ghost"
                style={{
                  border: String(selectedSlot?.id) === String(slot.id) ? '1px solid var(--accent)' : '1px solid rgba(255,255,255,0.1)'
                }}
                onClick={() => setSelectedSlot(slot)}>
                {dayjs(slot.start).format('HH:mm')} - {dayjs(slot.end).format('HH:mm')}
              </button>
            ))}
          </div>
        </section>
      )}

      {selectedSlot && (
        <section style={{ marginTop: 18 }}>
          <StepHeader step={4} title="Datos del cliente" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 12 }}>
            <div>
              <label>Nombre</label>
              <input value={clientData.name} onChange={(e) => setClientData({ ...clientData, name: e.target.value })} required />
            </div>
            <div>
              <label>Email</label>
              <input type="email" value={clientData.email} onChange={(e) => setClientData({ ...clientData, email: e.target.value })} required />
            </div>
            <div>
              <label>Teléfono</label>
              <input value={clientData.phone} onChange={(e) => setClientData({ ...clientData, phone: e.target.value })} />
            </div>
          </div>
          <div style={{ marginTop: 8 }}>
            <label>Notas</label>
            <textarea
              value={clientData.notes}
              onChange={(e) => setClientData({ ...clientData, notes: e.target.value })}
              style={{ width: '100%', minHeight: 80 }}
            />
          </div>
        </section>
      )}

      {selectedSlot && (
        <section style={{ marginTop: 18 }}>
          <StepHeader step={5} title="Confirmación" />
          <div className="card" style={{ maxWidth: 520 }}>
            <p><strong>Servicio:</strong> {selectedService?.name}</p>
            <p><strong>Fecha:</strong> {dayjs(selectedSlot.start).format('DD/MM/YYYY HH:mm')}</p>
            <p><strong>Cliente:</strong> {clientData.name || 'Completa tu nombre'}</p>
          </div>
          <button
            className="btn btn-primary"
            style={{ marginTop: 12 }}
            disabled={bookingMutation.isLoading}
            onClick={onConfirm}>
            {bookingMutation.isLoading ? 'Reservando...' : 'Confirmar reserva'}
          </button>
          {bookingMutation.isError && (
            <div style={{ color: 'salmon', marginTop: 8 }}>
              No se pudo confirmar la reserva. El horario pudo haberse tomado, intenta con otro slot.
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default BookingFlow;
