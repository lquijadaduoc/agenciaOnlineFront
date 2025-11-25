import React from 'react';
import { useProfile, useUpdateProfile } from '../../hooks/useProfile';
import { useForm } from 'react-hook-form';
import useToast from '../../hooks/useToast';

const Profile = () => {
  const { data, isLoading } = useProfile();
  const update = useUpdateProfile();
  const { register, handleSubmit, reset, watch } = useForm();
  const { addToast } = useToast();

  React.useEffect(() => {
    if (data) reset(data);
  }, [data]);

  const onSubmit = async (vals) => {
    try {
      await update.mutateAsync(vals);
      addToast('Perfil actualizado', 'success');
    } catch (e) {
      addToast('Error al guardar perfil', 'error');
    }
  };

  const publicUrl = `${window.location.origin}/p/${watch('slug') || data?.slug || ''}`;

  if (isLoading) return <div style={{ padding: 24 }}>Cargando...</div>;

  return (
    <div style={{ padding: 24 }}>
      <h2>Perfil profesional</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 640, display: 'grid', gap: 12 }}>
        <div>
          <label>Nombre público</label>
          <input {...register('name')} />
        </div>
        <div>
          <label>Slug público</label>
          <input {...register('slug')} />
        </div>
        <div>
          <label>Bio</label>
          <textarea {...register('bio')} />
        </div>
        <div>
          <label>Teléfono</label>
          <input {...register('phone')} />
        </div>
        <div>
          <label>Dirección</label>
          <input {...register('address')} />
        </div>
        <div>
          <label>Zona horaria</label>
          <input {...register('timezone')} />
        </div>
        <div>
          <label>URL pública</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input value={publicUrl} readOnly />
            <button type="button" onClick={() => navigator.clipboard.writeText(publicUrl)}>Copiar</button>
          </div>
        </div>
        <div>
          <button type="submit">Guardar</button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
