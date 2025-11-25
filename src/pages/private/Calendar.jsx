import React, { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { useAppointments } from '../../hooks/useAppointments';
import { useNavigate } from 'react-router-dom';

const Calendar = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('week'); // week | month
  const [anchorDate, setAnchorDate] = useState(dayjs().format('YYYY-MM-DD'));
  const startDate = dayjs(anchorDate).startOf(view === 'week' ? 'week' : 'month');
  const endDate = startDate.add(view === 'week' ? 6 : 29, 'day');

  const params = useMemo(
    () => ({
      dateFrom: startDate.format('YYYY-MM-DD'),
      dateTo: endDate.format('YYYY-MM-DD')
    }),
    [startDate, endDate]
  );

  const { data, isLoading } = useAppointments(params);

  const groupedByDay = useMemo(() => {
    const groups = {};
    (data || []).forEach((apt) => {
      const dayKey = dayjs(apt.start).format('YYYY-MM-DD');
      if (!groups[dayKey]) groups[dayKey] = [];
      groups[dayKey].push(apt);
    });
    return groups;
  }, [data]);

  return (
    <div style={{ padding: 24 }}>
      <h2>Calendario</h2>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
        <label>Vista:</label>
        <select value={view} onChange={(e) => setView(e.target.value)}>
          <option value="week">Semana</option>
          <option value="month">Mes</option>
        </select>
        <label>Fecha referencia:</label>
        <input type="date" value={anchorDate} onChange={(e) => setAnchorDate(e.target.value)} />
        <div style={{ color: '#94a3b8' }}>
          {startDate.format('DD MMM')} - {endDate.format('DD MMM')}
        </div>
      </div>

      {isLoading && <div>Cargando calendario...</div>}
      {!isLoading && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
          {Array.from({ length: endDate.diff(startDate, 'day') + 1 }).map((_, idx) => {
            const day = startDate.add(idx, 'day');
            const key = day.format('YYYY-MM-DD');
            const list = groupedByDay[key] || [];
            return (
              <div key={key} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong>{day.format('dddd')}</strong>
                  <span>{day.format('DD/MM')}</span>
                </div>
                {list.length === 0 && <div style={{ color: '#94a3b8', marginTop: 4 }}>Sin citas</div>}
                {list.map((apt) => (
                  <div
                    key={apt.id}
                    style={{ marginTop: 6, padding: 6, border: '1px solid rgba(255,255,255,0.04)', borderRadius: 8, cursor: 'pointer' }}
                    onClick={() => navigate(`/appointments/${apt.id}`)}>
                    <div style={{ fontWeight: 600 }}>{dayjs(apt.start).format('HH:mm')} - {apt.clientName}</div>
                    <div style={{ color: '#94a3b8', fontSize: 12 }}>{apt.serviceName}</div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Calendar;
