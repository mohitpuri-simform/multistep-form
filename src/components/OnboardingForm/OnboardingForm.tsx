import { FormProvider, useForm } from 'react-hook-form';
import { onboardingSteps } from '../../config/onboardingSteps.constant';
import type { AgeSchemaType } from '../AgeStep/schema/ageSchema';
import type { EmailSchemaType } from '../EmailStep/schema/emailSchema';
import type { NameSchemaType } from '../NameStep/schema/NameSchema';
import { useMultiStepForm } from '../../hooks/useMultiStepForm';
import { useUnsavedChangesWarning } from '../../hooks/useUnsavedChangesWarning';
import FormHeader from '../FormHeader/FormHeader';

type FormValues = NameSchemaType & EmailSchemaType & AgeSchemaType;

export default function OnboardingForm() {
  const methods = useForm<FormValues>({
    defaultValues: {
      name: '',
      email: '',
      age: 18,
    },
  });

  const {
    formState: { isDirty },
  } = methods;

  useUnsavedChangesWarning(isDirty);

  const {
    currentStep,
    currentStepIndex,
    isFirstStep,
    isLastStep,
    nextStep,
    previousStep,
    validateCurrentStep,
    totalSteps,
  } = useMultiStepForm({
    steps: onboardingSteps,
    methods,
  });

  const CurrentStepComponent = currentStep.component;

  const handleNext = () => {
    const isCurrentStepValid = validateCurrentStep();
    if (!isCurrentStepValid) return;

    nextStep();
  };

  const handleSubmit = () => {
    const isCurrentStepValid = validateCurrentStep();
    if (!isCurrentStepValid) return;
    console.log(methods.getValues());
  };

  return (
    <div className="form-card">
      <FormHeader currentStepIndex={currentStepIndex} totalSteps={totalSteps} />

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(handleSubmit)}>
          <CurrentStepComponent />

          <div className="form-actions">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={previousStep}
              disabled={isFirstStep}
            >
              Back
            </button>
            <button
              type={isLastStep ? 'submit' : 'button'}
              className="btn btn--primary"
              onClick={isLastStep ? undefined : handleNext}
            >
              {isLastStep ? 'Submit' : 'Next'}
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
