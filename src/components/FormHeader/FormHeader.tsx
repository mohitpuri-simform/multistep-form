type FormHeaderProps = {
  currentStepIndex: number;
  totalSteps: number;
};

export default function FormHeader({ currentStepIndex, totalSteps }: FormHeaderProps) {
  return (
    <div className="form-header">
      <h1 className="form-header__title">Multi Step Form</h1>
      <div className="form-header__progress">
        {Array.from({ length: totalSteps }, (_, i) => (
          <span
            key={i}
            className={[
              'form-header__step-dot',
              i === currentStepIndex ? 'form-header__step-dot--active' : '',
              i < currentStepIndex ? 'form-header__step-dot--completed' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          />
        ))}
        <span className="form-header__step-label">
          {currentStepIndex + 1} / {totalSteps}
        </span>
      </div>
    </div>
  );
}
