import './App.css';
import { FormProvider, useForm } from 'react-hook-form';
import { onboardingSteps } from './config/onboardingSteps.constant';
import { useMultiStepForm } from './hooks/useMultiStepForm';
import type { AgeSchemaType } from './components/AgeStep/schema/ageSchema';
import type { EmailSchemaType } from './components/EmailStep/schema/emailSchema';
import type { NameSchemaType } from './components/NameStep/schema/NameSchema';

type FormValues = NameSchemaType & EmailSchemaType & AgeSchemaType;

function App() {
  const methods = useForm<FormValues>({
    defaultValues: {
      name: '',
      email: '',
      age: 18,
    },
  });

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

  const handleNext = async () => {
    const isCurrentStepValid = await validateCurrentStep();

    if (!isCurrentStepValid) {
      return;
    }

    if (isLastStep) {
      console.log(methods.getValues());
      return;
    }

    nextStep();
  };

  return (
    <main>
      <h1>Multi Step Form</h1>
      <p>
        Step {currentStepIndex + 1} of {totalSteps}
      </p>

      <FormProvider {...methods}>
        <form onSubmit={(event) => event.preventDefault()}>
          <CurrentStepComponent />

          <div>
            <button type="button" onClick={previousStep} disabled={isFirstStep}>
              Back
            </button>
            <button type="button" onClick={handleNext}>
              {isLastStep ? 'Submit' : 'Next'}
            </button>
          </div>
        </form>
      </FormProvider>
    </main>
  );
}

export default App;
