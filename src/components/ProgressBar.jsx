import "./ProgressBar.css";

/**
 * ProgressBar
 * Displays the current step out of the total steps, along with an
 * animated horizontal progress indicator.
 *
 * Props:
 * - currentStep (number): the active step (1-based index)
 * - totalSteps (number): total number of steps in the wizard
 */
function ProgressBar({ currentStep, totalSteps }) {
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="progress-wrapper" role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Step ${currentStep} of ${totalSteps}`}
    >
      <div className="progress-header">
        <span className="progress-label">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="progress-percentage">{percentage}%</span>
      </div>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="progress-steps">
        {Array.from({ length: totalSteps }, (_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;
          return (
            <div
              key={stepNumber}
              className={`step-dot ${isCompleted ? "completed" : ""} ${
                isActive ? "active" : ""
              }`}
            >
              {isCompleted ? "✓" : stepNumber}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProgressBar;
