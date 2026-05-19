import { useFormContext } from 'react-hook-form';

type NameField = {
  name: string;
};

export default function NameStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<NameField>();

  return (
    <div>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        type="text"
        placeholder="Enter your name"
        {...register('name')}
      />
      {errors.name?.message && <p>{errors.name.message}</p>}
    </div>
  );
}
