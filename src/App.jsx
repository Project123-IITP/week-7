import { useState } from "react";
import ProgressBar from "./components/ProgressBar";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import Success from "./components/Success";
import "./App.css";

// The single source of truth for the entire wizard. All step components
// receive slices of this object and report changes back up via updateFormData.
const initialFormData = {
  firstName: "",
  lastName: "",
  dob: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const TOTAL_STEPS = 3;

function App() {
  // currentStep drives which step component is rendered.
  // A value of "success" indicates the final confirmation screen.
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Merge new field values into the shared form state without
  // discarding data collected in other steps.
  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  const goNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  };

  const goBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleFinalSubmit = () => {
    setIsSubmitted(true);
  };

  // Resets the entire wizard back to its initial empty state so the
  // user can register a new account from scratch.
  const handleRestart = () => {
    setFormData(initialFormData);
    setCurrentStep(1);
    setIsSubmitted(false);
  };

  return (
    <div className="app-container">
      <div className="wizard-card">
        <div className="wizard-header">
          <h1 className="wizard-title">Create Your Account</h1>
          <p className="wizard-subtitle">
            Enterprise-grade registration in just a few steps.
          </p>
        </div>

        {!isSubmitted && (
          <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />
        )}

        {isSubmitted ? (
          <Success formData={formData} onRestart={handleRestart} />
        ) : (
          <>
            {currentStep === 1 && (
              <StepOne
                formData={formData}
                updateFormData={updateFormData}
                goNext={goNext}
              />
            )}
            {currentStep === 2 && (
              <StepTwo
                formData={formData}
                updateFormData={updateFormData}
                goNext={goNext}
                goBack={goBack}
              />
            )}
            {currentStep === 3 && (
              <StepThree
                formData={formData}
                goBack={goBack}
                onSubmit={handleFinalSubmit}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
