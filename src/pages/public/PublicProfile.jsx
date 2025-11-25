import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import publicService from '../../api/publicService';

const PublicProfile = () => {
  const { slug } = useParams();
  const { data: professional, isLoading, error } = useQuery(
    ['public','professional', slug],
    () => publicService.getPublicProfessional(slug)
  );
  const { data: services, isLoading: servicesLoading } = useQuery(
    ['public','services', slug],
    () => publicService.listPublicServices(slug)
  );

  if (isLoading) return <div style={{ padding: 24 }}>Cargando perfil...</div>;
  if (error) return <div style={{ padding: 24 }}>No se encontró el profesional.</div>;

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>{professional?.name || `Perfil público: ${slug}`}</h2>
          <p style={{ color: '#94a3b8', maxWidth: 640 }}>{professional?.bio || 'Profesional sin descripción'}</p>
          <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
            {professional?.location && <span>📍 {professional.location}</span>}
            {professional?.timezone && <span>🕒 {professional.timezone}</span>}
          </div>
        </div>
        <Link to={`/p/${slug}/book`} className="btn btn-primary">Reservar cita</Link>
      </div>

      <section style={{ marginTop: 24 }}>
        <h3>Servicios</h3>
        {servicesLoading && <div>Cargando servicios...</div>}
        {!servicesLoading && (!services || services.length === 0) && <div>No hay servicios publicados.</div>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 12 }}>
          {services?.map((svc) => (
            <div key={svc.id} className="card">
              <h4>{svc.name}</h4>
              <p style={{ color: '#94a3b8' }}>{svc.description || 'Sin descripción'}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                <div>{svc.duration} min · ${svc.price}</div>
                <Link to={`/p/${slug}/book?service=${svc.id}`} className="btn btn-ghost">Reservar</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PublicProfile;
