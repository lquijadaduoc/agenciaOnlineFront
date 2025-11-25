import React from 'react';

const Placeholder = ({ name = 'Page' }) => (
  <div style={{ padding: 24 }}>
    <h2>{name}</h2>
    <p>Esta es una página placeholder. Aquí se implementará la UI real en próximas etapas.</p>
  </div>
);

export default Placeholder;
