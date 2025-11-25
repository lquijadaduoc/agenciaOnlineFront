import React from 'react';
import { useParams } from 'react-router-dom';

const AdminProfessionalDetail = () => {
  const { id } = useParams();
  return (
    <div style={{ padding: 24 }}>
      <h2>Professional Admin Detail {id}</h2>
    </div>
  );
};

export default AdminProfessionalDetail;
