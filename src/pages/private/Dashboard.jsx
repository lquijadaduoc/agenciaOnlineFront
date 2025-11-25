import React from 'react';
import { useQuery } from '@tanstack/react-query';
import dashboardService from '../../api/dashboardService';
import dayjs from 'dayjs';

const StatCard = ({ label, value, accent }) => (
  <div className="card" style={{ padding: 16 }}>
    <div style={{ color: '#94a3b8', fontSize: 12 }}>{label}</div>
    <div style={{ fontSize: 28, fontWeight: 700, color: accent || 'white' }}>{value}</div>
  </div>
);

const AppointmentMiniCard = ({ item }) => (
  <div style={{ padding: 10, border: '1px solid rgba(255,255,255,0.04)', borderRadius: 10 }}>
    <div style={{ fontWeight: 600 }}>{item.clientName}</div>
    <div style={{ color: '#94a3b8', fontSize: 12 }}>{item.serviceName}</div>
    <div style={{ color: '#94a3b8', fontSize: 12 }}>{dayjs(item.start).format('DD/MM HH:mm')}</div>
  </div>
);

const Dashboard = () => {
  const { data, isLoading, error } = useQuery(['dashboard','summary'], dashboardService.getDashboardSummary);

  if (isLoading) return <div style={{ padding: 24 }}>Cargando dashboard...</div>;
  if (error) return <div style={{ padding: 24 }}>No se pudo cargar el dashboard.</div>;

  const stats = data?.metrics || {};

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h2>Dashboard</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 12 }}>
        <StatCard label="Citas este mes" value={stats.monthAppointments ?? '-'} accent="var(--accent)" />
        <StatCard label="Canceladas" value={stats.cancelled ?? '-'} accent="#f97316" />
        <StatCard label="Completadas" value={stats.completed ?? '-'} accent="#22c55e" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14 }}>
        <div className="card">
          <h4>Próximas citas</h4>
          {data?.upcomingAppointments?.length ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {data.upcomingAppointments.map((apt) => (
                <AppointmentMiniCard key={apt.id} item={apt} />
              ))}
            </div>
          ) : (
            <div style={{ color: '#94a3b8' }}>Sin citas próximas</div>
          )}
        </div>
        <div className="card">
          <h4>Citas de hoy</h4>
          {data?.todayAppointments?.length ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {data.todayAppointments.map((apt) => (
                <AppointmentMiniCard key={apt.id} item={apt} />
              ))}
            </div>
          ) : (
            <div style={{ color: '#94a3b8' }}>No hay citas para hoy</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
