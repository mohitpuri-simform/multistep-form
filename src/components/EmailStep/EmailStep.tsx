import { useFormContext } from 'react-hook-form';

type EmailField = {
  email: string;
};

export default function EmailStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<EmailField>();

  return (
    <div>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        placeholder="Enter your email"
        {...register('email')}
      />
      {errors.email?.message && <p>{errors.email.message}</p>}
    </div>
  );
}
