import { useEffect, useRef } from 'react';
import type { FieldValues, UseFormReturn } from 'react-hook-form';

const DRAFT_KEY = 'msf_form_draft';
const DEBOUNCE_MS = 500;

export function useFormDraft<TFieldValues extends FieldValues>(
  methods: UseFormReturn<TFieldValues>
) {
  const { watch, reset } = methods;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(DRAFT_KEY);

    if (!saved) {
      return;
    }

    try {
      const parsed = JSON.parse(saved) as TFieldValues;
      reset(parsed, { keepDefaultValues: true });
    } catch {
      localStorage.removeItem(DRAFT_KEY);
    }
  }, [reset]);

  useEffect(() => {
    const subscription = watch((values) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
      }, DEBOUNCE_MS);
    });

    return () => {
      subscription.unsubscribe();

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [watch]);

  const clearDraft = () => {
    localStorage.removeItem(DRAFT_KEY);
  };

  return { clearDraft };
}
