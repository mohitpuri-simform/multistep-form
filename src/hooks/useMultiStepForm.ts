import { useState } from 'react';
import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import type { Step } from '../config/onboardingSteps.constant';

type UseMultiStepFormParams<TFieldValues extends FieldValues> = {
  steps: Step<TFieldValues>[];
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
    if (isLastStep) return;
    setCurrentStepIndex((prev) => prev + 1);
  };

  const previousStep = () => {
    if (isFirstStep) return;
    setCurrentStepIndex((prev) => prev - 1);
  };

  const validateCurrentStep = () => {
    const result = currentStep.schema.safeParse(methods.getValues());

    if (result.success) return true;

    for (const issue of result.error.issues) {
      if (issue.path.length === 0) continue;

      // join -> for nested fields validations
      const fieldName = issue.path.join('.') as Path<TFieldValues>;

      methods.setError(fieldName, {
        type: 'manual',
        message: issue.message,
      });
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
    validateCurrentStep,
    totalSteps: steps.length,
  };
}
