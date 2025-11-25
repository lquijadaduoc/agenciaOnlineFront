import React from 'react';
import { useForm } from 'react-hook-form';
import AdminLayout from '../../components/layout/AdminLayout';

const AdminLogin = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = () => alert('Admin login not implemented');
  return (
    <AdminLayout>
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Email</label>
          <input {...register('email')} />
        </div>
        <div>
          <label>Password</label>
          <input {...register('password')} type="password" />
        </div>
        <button type="submit">Login</button>
      </form>
    </AdminLayout>
  );
};

export default AdminLogin;
