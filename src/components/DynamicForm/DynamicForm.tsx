import { useFormSchema } from './useFormSchema';
import FormSkeleton from './FormSkeleton';
import { DynamicFormContent } from './DynamicFormContent';

export default function DynamicForm() {
  const result = useFormSchema();

  if (result.status === 'loading') return <FormSkeleton />;
  if (result.status === 'error')
    return <p className="form-load-error">Failed to load form schema.</p>;

  return <DynamicFormContent schema={result.schema} />;
}
