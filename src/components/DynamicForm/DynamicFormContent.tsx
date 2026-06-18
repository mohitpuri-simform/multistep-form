import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import type { FormSchema } from '../../types/dynamicForm';
import DynamicField from './DynamicField';
import { buildDefaultValues } from './utils/buildDefaultValues';
import { buildZodSchema } from './utils/buildZodSchema';

export function DynamicFormContent({ schema }: { schema: FormSchema }) {
  const zodSchema = useMemo(
    () => buildZodSchema(schema.fields),
    [schema.fields]
  );
  const defaultValues = useMemo(
    () => buildDefaultValues(schema.fields),
    [schema.fields]
  );

  const methods = useForm({
    resolver: zodResolver(zodSchema),
    defaultValues,
  });

  const onSubmit = (data: Record<string, unknown>) => {
    console.log('Dynamic form submitted:', data);
  };

  return (
    <div className="form-card">
      <h2 className="dynamic-form-title">Dynamic Form</h2>
      <p className="dynamic-form-subtitle">
        Fill in the fields below to continue.
      </p>
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          {schema.fields.map((field) => (
            <DynamicField key={field.id} field={field} />
          ))}
          <button type="submit" className="btn btn--primary btn--full">
            Submit
          </button>
        </form>
      </FormProvider>
    </div>
  );
}
