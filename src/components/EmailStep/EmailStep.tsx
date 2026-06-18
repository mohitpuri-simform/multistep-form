import { useFormContext } from 'react-hook-form';
import type { OnboardingFormValues } from '../../config/onboardingSteps.constant';

type EmailField = Pick<OnboardingFormValues, 'email'>;

export default function EmailStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<EmailField>();

  return (
    <div className="form-field">
      <label htmlFor="email" className="form-field__label">
        Email
      </label>
      <input
        id="email"
        type="email"
        placeholder="Enter your email"
        className={`form-field__input${errors.email?.message ? ' form-field__input--error' : ''}`}
        {...register('email')}
      />
      {errors.email?.message && (
        <p className="form-field__error">{errors.email.message}</p>
      )}
    </div>
  );
}
