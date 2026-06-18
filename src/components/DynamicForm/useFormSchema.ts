import { useEffect, useState } from 'react';
import type { FormSchema } from '../../types/dynamicForm';
import { fetchFormSchema } from '../../services/mockFormApi';

type UseFormSchemaResult =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; schema: FormSchema };

export function useFormSchema(): UseFormSchemaResult {
  const [result, setResult] = useState<UseFormSchemaResult>({ status: 'loading' });

  useEffect(() => {
    fetchFormSchema()
      .then((schema) => setResult({ status: 'success', schema }))
      .catch(() => setResult({ status: 'error' }));
  }, []);

  return result;
}
