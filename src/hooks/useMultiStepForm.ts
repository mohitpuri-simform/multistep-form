import { useState } from 'react';
import type { ComponentType } from 'react';
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import type { z } from 'zod';

type StepSchema = z.ZodObject<z.ZodRawShape>;

type Step = {
  id: string;
  component: ComponentType;
  schema: StepSchema;
};

type UseMultiStepFormParams<TFieldValues extends FieldValues> = {
  steps: Step[];
  methods: UseFormReturn<TFieldValues>;
};

export function useMultiStepForm<TFieldValues extends FieldValues>({
  steps,
  methods,
}: UseMultiStepFormParams<TFieldValues>) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const currentStep = steps[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === steps.length - 1;

  const nextStep = () => {
    if (isLastStep) {
      return;
    }

    setCurrentStepIndex((prev) => prev + 1);
  };

  const previousStep = () => {
    if (isFirstStep) {
      return;
    }

    setCurrentStepIndex((prev) => prev - 1);
  };

  const goToStep = (stepIndex: number) => {
    if (stepIndex < 0 || stepIndex >= steps.length) {
      return;
    }

    setCurrentStepIndex(stepIndex);
  };

  const validateCurrentStep = async () => {
    const fieldNames = Object.keys(
      currentStep.schema.shape
    ) as Path<TFieldValues>[];
    const result = currentStep.schema.safeParse(methods.getValues());

    methods.clearErrors(fieldNames);

    if (result.success) {
      return true;
    }

    for (const issue of result.error.issues) {
      const [fieldName] = issue.path;

      if (typeof fieldName === 'string') {
        methods.setError(fieldName as Path<TFieldValues>, {
          type: 'manual',
          message: issue.message,
        });
      }
    }

    return false;
  };

  return {
    currentStep,
    currentStepIndex,
    isFirstStep,
    isLastStep,
    nextStep,
    previousStep,
    goToStep,
    validateCurrentStep,
    totalSteps: steps.length,
  };
}
