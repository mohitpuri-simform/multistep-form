import { useFormContext } from 'react-hook-form';
import type { DynamicFieldConfig } from '../../types/dynamicForm';

interface DynamicFieldProps {
  field: DynamicFieldConfig;
}

export default function DynamicField({ field }: DynamicFieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors[field.id]?.message as string | undefined;

  switch (field.type) {
    case 'text':
    case 'email':
    case 'password':
      return (
        <div className="form-field">
          <label htmlFor={field.id} className="form-field__label">
            {field.label}
          </label>
          <input
            id={field.id}
            type={field.type}
            placeholder={field.placeholder}
            className={`form-field__input${error ? ' form-field__input--error' : ''}`}
            {...register(field.id)}
          />
          {error && <span className="form-field__error">{error}</span>}
        </div>
      );

    case 'radio':
      return (
        <div className="form-field">
          <fieldset className="form-field__fieldset">
            <legend className="form-field__legend">{field.label}</legend>
            <div className="form-field__radio-group">
              {field.options?.map((option) => (
                <label key={option.value} className="form-field__radio-label">
                  <input
                    type="radio"
                    value={option.value}
                    className="form-field__radio-input"
                    {...register(field.id)}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
          {error && <span className="form-field__error">{error}</span>}
        </div>
      );

    case 'select':
      return (
        <div className="form-field">
          <label htmlFor={field.id} className="form-field__label">
            {field.label}
          </label>
          <select
            id={field.id}
            className={`form-field__select${error ? ' form-field__input--error' : ''}`}
            {...register(field.id)}
          >
            <option value="">Select {field.label.toLowerCase()}</option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {error && <span className="form-field__error">{error}</span>}
        </div>
      );

    case 'checkbox':
      return (
        <div className="form-field">
          <label className="form-field__checkbox-label">
            <input
              type="checkbox"
              className="form-field__checkbox-input"
              {...register(field.id)}
            />
            {field.label}
          </label>
          {error && <span className="form-field__error">{error}</span>}
        </div>
      );

    default:
      return null;
  }
}
