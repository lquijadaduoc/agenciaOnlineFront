import React from 'react';
import { Link } from 'react-router-dom';

const Illustration = () => (
  <div className="hero-card floaty">
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ width: '52%' }}>
          <div style={{ background: '#fff', height: 12, borderRadius: 8, marginBottom: 6 }} />
          <div style={{ background: '#E2E8F0', height: 10, borderRadius: 8, width: '70%' }} />
        </div>
        <div style={{ background: '#E0F2FE', borderRadius: 12, padding: 10, color: '#0EA5E9', fontWeight: 700 }}>
          Próximas citas ↑
        </div>
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        {[1, 2, 3].map((i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 12, padding: 12, boxShadow: '0 6px 16px rgba(37,99,235,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ color: '#1E293B' }}>Sesión {i}</strong>
              <span style={{ background: '#DBEAFE', color: '#1E3A8A', padding: '4px 8px', borderRadius: 8, fontSize: 12 }}>Confirmada</span>
            </div>
            <div style={{ color: '#475569', fontSize: 13 }}>Cliente · 14:00 hs</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Icon = ({ name }) => {
  const icons = {
    clock: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    link: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
        <path d="M10 14a5 5 0 0 1 0-7l1.5-1.5a5 5 0 0 1 7 7L17 13" />
        <path d="M14 10a5 5 0 0 1 0 7L12.5 18.5a5 5 0 0 1-7-7L7 11" />
      </svg>
    ),
    spark: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
        <path d="M12 3v4" />
        <path d="M5.6 5.6 8 8" />
        <path d="M3 12h4" />
        <path d="M5.6 18.4 8 16" />
        <path d="M12 17v4" />
        <path d="m16 16 2.4 2.4" />
        <path d="M17 12h4" />
        <path d="M16 8l2.4-2.4" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6">
        <path d="m5 12 4 4 10-10" />
      </svg>
    )
  };
  return <div className="icon-badge">{icons[name] || icons.check}</div>;
};

const Landing = () => {
  return (
    <div>
      <section className="hero">
        <div className="left">
          <h1>Organiza tus citas de forma profesional.</h1>
          <p>
            Automatiza tu agenda, permite reservas online y gestiona clientes desde un panel simple, moderno y seguro.
            Agenda Online: tu tiempo, bajo control.
          </p>
          <div className="cta">
            <Link to="/register" className="btn btn-primary pulse">Comienza gratis</Link>
            <Link to="/p/sample-professional" className="btn btn-ghost">Ver demo</Link>
          </div>
          <div className="mini-metrics">
            <div className="mini-card">
              <div style={{ color: '#1E3A8A', fontWeight: 700 }}>+10k</div>
              <div className="muted">Citas gestionadas</div>
            </div>
            <div className="mini-card">
              <div style={{ color: '#10B981', fontWeight: 700 }}>24/7</div>
              <div className="muted">Reservas online</div>
            </div>
            <div className="mini-card">
              <div style={{ color: '#2563EB', fontWeight: 700 }}>Minutos</div>
              <div className="muted">Para dejarla lista</div>
            </div>
          </div>
        </div>

        <div className="right">
          <Illustration />
        </div>
      </section>

      <section className="section muted">
        <div className="container">
          <h2>Beneficios principales</h2>
          <p className="section-sub">Pensado para psicólogos, terapeutas, coaches, profesores y cualquier profesional independiente.</p>
          <div className="grid-3">
            {[
              { icon: 'clock', title: 'Ahorra tiempo', text: 'Evita agendar manualmente. Todo queda ordenado y sincronizado.' },
              { icon: 'link', title: 'Reserva online', text: 'Comparte tu link público y recibe reservas en segundos.' },
              { icon: 'spark', title: 'Control total', text: 'Disponibilidad, clientes, notas y recordatorios en un solo panel.' },
              { icon: 'check', title: 'Imagen profesional', text: 'Proyecta confianza con tu propia página de reservas.' }
            ].map((b, idx) => (
              <div className="card hover-card fade-up" key={b.title} style={{ display: 'flex', gap: 12, animationDelay: `${idx * 80}ms` }}>
                <Icon name={b.icon} />
                <div>
                  <h4>{b.title}</h4>
                  <p className="muted">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Cómo funciona</h2>
          <div className="steps">
            {[
              { step: '1', title: 'Crea tu cuenta', text: 'Configura servicios y disponibilidad en minutos.' },
              { step: '2', title: 'Comparte tu enlace', text: 'Cada profesional tiene su página pública de reservas.' },
              { step: '3', title: 'Recibe y gestiona', text: 'Citas confirmadas con recordatorios automáticos y panel completo.' }
            ].map((s, idx) => (
              <div className="card hover-card fade-up" style={{ animationDelay: `${idx * 80}ms` }} key={s.step}>
                <div className="step-circle">{s.step}</div>
                <h4>{s.title}</h4>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Todo lo que necesitas</h2>
          <p className="section-sub">Agenda inteligente, reservas 24/7, control de clientes y recordatorios automáticos.</p>
          <div className="feature-list">
            {[
              'Agenda inteligente con vistas semana/mes',
              'Reserva online 24/7 y cancelación con token',
              'Control de clientes e historial de sesiones',
              'Notas privadas y tareas por cliente',
              'Bloqueos y excepciones de horarios',
              'Recordatorios por correo',
              'Panel responsive (celular, tablet, PC)',
              'Dashboard con métricas y próximos turnos'
            ].map((f, idx) => (
              <div className="feature-row fade-up" style={{ animationDelay: `${idx * 60}ms` }} key={f}>
                <div className="feature-bullet">✓</div>
                <div>{f}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="container">
          <h2>Profesionales que ya se olvidaron del WhatsApp</h2>
          <div className="testimonials">
            {[
              { name: 'Carolina, Psicóloga clínica', quote: 'Antes agendaba todo por WhatsApp, ahora la agenda se llena sola y no pierdo ninguna sesión.' },
              { name: 'Matías, Kinesiólogo', quote: 'Mis pacientes aman agendar sin escribir. La app me ordenó la vida.' },
              { name: 'Ana, Coach', quote: 'Configurar servicios y horarios me tomó minutos. Ahora tengo control total.' }
            ].map((t) => (
              <div className="testimonial" key={t.name}>
                <strong>{t.name}</strong>
                <div className="quote">“{t.quote}”</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Planes simples</h2>
          <p className="section-sub">Prueba gratis. Elige el plan que más se ajuste a tu consulta o servicio.</p>
          <div className="pricing">
            {[
              { name: 'Básico', price: 'Gratis', desc: 'Hasta X citas mensuales, link público y panel básico.' },
              { name: 'Pro', price: '$X.XXX / mes', desc: 'Citas ilimitadas, recordatorios automáticos, notas y disponibilidad avanzada.', highlight: true },
              { name: 'Premium', price: '$X.XXX / mes', desc: 'Todo Pro + soporte prioritario e integración con WhatsApp (próximo).' }
            ].map((p, idx) => (
              <div className={`price-card hover-card fade-up ${p.highlight ? 'highlight' : ''}`} style={{ animationDelay: `${idx * 80}ms` }} key={p.name}>
                {p.highlight && <div className="price-badge">Recomendado</div>}
                <h3>{p.name}</h3>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#1E3A8A' }}>{p.price}</div>
                <p className="muted" style={{ marginTop: 6 }}>{p.desc}</p>
                <div style={{ marginTop: 14 }}>
                  <Link to="/register" className="btn btn-primary">Probar</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        <div className="cta-band">
          <div className="left">
            <h3 style={{ margin: 0 }}>Empieza a organizar tus citas hoy mismo</h3>
            <div className="muted" style={{ color: '#E2E8F0' }}>
              Prueba Agenda Online y lleva tu consulta al siguiente nivel. Configuración en minutos, sin tarjeta.
            </div>
          </div>
          <div>
            <Link to="/register" className="btn btn-primary">Crear mi cuenta gratis</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
