import { useFormContext } from 'react-hook-form';
import type { OnboardingFormValues } from '../../config/onboardingSteps.constant';

type AgeField = Pick<OnboardingFormValues, 'age'>;

export default function AgeStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<AgeField>();

  return (
    <div className="form-field">
      <label htmlFor="age" className="form-field__label">
        Age
      </label>
      <input
        id="age"
        type="number"
        min={18}
        max={120}
        className={`form-field__input${errors.age?.message ? ' form-field__input--error' : ''}`}
        {...register('age', { valueAsNumber: true })}
      />
      {errors.age?.message && (
        <p className="form-field__error">{errors.age.message}</p>
      )}
    </div>
  );
}
