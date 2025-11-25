import React from 'react';

const Table = ({ columns = [], data = [], loading = false }) => {
  if (loading) return <div>Cargando...</div>;
  if (!loading && data.length === 0) return <div style={{ color: '#94a3b8' }}>Sin registros</div>;
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.key} style={{ textAlign: 'left', padding: 8, borderBottom: '1px solid #eee' }}>
              {c.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={row.id || idx}>
            {columns.map((c) => (
              <td key={c.key} style={{ padding: 8, borderBottom: '1px solid #fafafa' }}>
                {c.render ? c.render(row) : row[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
