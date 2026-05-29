type FormHeaderProps = {
  currentStepIndex: number;
  totalSteps: number;
};

export default function FormHeader({
  currentStepIndex,
  totalSteps,
}: FormHeaderProps) {
  return (
    <>
      <h1>Multi Step Form</h1>
      <p>
        Step {currentStepIndex + 1} of {totalSteps}
      </p>
    </>
  );
}
