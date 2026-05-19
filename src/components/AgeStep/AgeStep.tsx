import { useFormContext } from 'react-hook-form';

type AgeField = {
  age: number;
};

export default function AgeStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<AgeField>();

  return (
    <div>
      <label htmlFor="age">Age</label>
      <input
        id="age"
        type="number"
        min={18}
        max={120}
        {...register('age', { valueAsNumber: true })}
      />
      {errors.age?.message && <p>{errors.age.message}</p>}
    </div>
  );
}
