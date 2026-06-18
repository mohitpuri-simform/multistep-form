import { useFormContext } from 'react-hook-form';
import type { OnboardingFormValues } from '../../config/onboardingSteps.constant';

type NameField = Pick<OnboardingFormValues, 'name'>;

export default function NameStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<NameField>();

  return (
    <div className="form-field">
      <label htmlFor="name" className="form-field__label">
        Name
      </label>
      <input
        id="name"
        type="text"
        placeholder="Enter your name"
        className={`form-field__input${errors.name?.message ? ' form-field__input--error' : ''}`}
        {...register('name')}
      />
      {errors.name?.message && (
        <p className="form-field__error">{errors.name.message}</p>
      )}
    </div>
  );
}
