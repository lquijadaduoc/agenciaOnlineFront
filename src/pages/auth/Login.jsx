import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';

const Login = () => {
  const { loginEmailPassword, loginGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useToast();
  const { register, handleSubmit } = useForm();

  const next = new URLSearchParams(location.search).get('next') || '/dashboard';

  const onSubmit = async (data) => {
    try {
      await loginEmailPassword(data.email, data.password);
      navigate(next, { replace: true });
    } catch (err) {
      addToast(err.message || 'Login failed', 'error');
    }
  };

  const onGoogle = async () => {
    try {
      await loginGoogle();
      navigate(next, { replace: true });
    } catch (err) {
      addToast(err.message || 'Google login failed', 'error');
    }
  };

  return (
    <div>
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: 8 }}>
          <label>Email</label>
          <input {...register('email', { required: true })} type="email" style={{ width: '100%', padding: 8 }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Contraseña</label>
          <input {...register('password', { required: true })} type="password" style={{ width: '100%', padding: 8 }} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button type="submit">Entrar</Button>
          <Button type="button" variant="ghost" onClick={onGoogle}>Entrar con Google</Button>
        </div>
      </form>
      <p style={{ marginTop: 12 }}>
        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </div>
  );
};

export default Login;
