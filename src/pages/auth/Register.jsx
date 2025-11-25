import React from 'react';
import { useForm } from 'react-hook-form';
import Button from '../../components/ui/Button';
import useToast from '../../hooks/useToast';

const Register = () => {
  const { register, handleSubmit } = useForm();
  const { addToast } = useToast();

  const onSubmit = async () => {
    addToast('Registro no implementado todavía', 'info');
  };

  return (
    <div>
      <h2>Registro</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: 8 }}>
          <label>Nombre</label>
          <input {...register('name')} style={{ width: '100%', padding: 8 }} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Email</label>
          <input {...register('email')} type="email" style={{ width: '100%', padding: 8 }} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Contraseña</label>
          <input {...register('password')} type="password" style={{ width: '100%', padding: 8 }} />
        </div>
        <Button type="submit">Crear cuenta</Button>
      </form>
    </div>
  );
};

export default Register;
