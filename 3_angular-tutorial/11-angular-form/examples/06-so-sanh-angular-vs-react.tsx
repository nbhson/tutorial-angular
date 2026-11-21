// React equivalent
import { useForm } from 'react-hook-form';

function LoginReact() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  async function onSubmit(data: any) {
    await fetch('/api/login', { method: 'POST', body: JSON.stringify(data) });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email', { required: true, pattern: /^\S+@\S+$/i })} />
      {errors.email && <span>Email bat buoc</span>}
      <button type="submit" disabled={isSubmitting}>Dang nhap</button>
    </form>
  );
}
