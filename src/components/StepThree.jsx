import "./StepThree.css";

/**
 * StepThree
 * Displays a read-only review of all data collected in Steps 1 and 2.
 * The password is masked for security. Submitting logs the final data
 * to the console and triggers the parent's onSubmit handler, which
 * switches the wizard to the Success screen.
 *
 * Props:
 * - formData: shared wizard state (all collected fields)
 * - goBack: navigate back to Step 2
 * - onSubmit: called when the user confirms submission
 */
function StepThree({ formData, goBack, onSubmit }) {
  // Format the date of birth for friendlier display (e.g. "January 5, 1995").
  const formattedDob = formData.dob
    ? new Date(formData.dob).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const handleSubmitClick = () => {
    // Log the complete, final form data as required.
    console.log("Final Registration Data:", formData);
    onSubmit();
  };

  const reviewItems = [
    { label: "First Name", value: formData.firstName },
    { label: "Last Name", value: formData.lastName },
    { label: "Date of Birth", value: formattedDob },
    { label: "Email", value: formData.email },
    { label: "Password", value: "•".repeat(Math.max(formData.password.length, 8)) },
  ];

  return (
    <div className="step-form">
      <h2 className="step-title">Review Your Information</h2>
      <p className="step-subtitle">
        Please confirm everything looks correct before submitting.
      </p>

      <div className="review-card">
        {reviewItems.map((item) => (
          <div className="review-row" key={item.label}>
            <span className="review-label">{item.label}</span>
            <span className="review-value">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="button-row">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={goBack}
          aria-label="Go back to previous step"
        >
          Back
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleSubmitClick}
          aria-label="Submit registration"
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default StepThree;
