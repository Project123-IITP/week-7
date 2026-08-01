import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { stepOneSchema } from "../schema/validationSchema";
import "./StepOne.css";

/**
 * StepOne
 * Collects the user's First Name, Last Name, and Date of Birth.
 * Validation is powered by React Hook Form + Zod, with real-time
 * (onChange) validation feedback.
 *
 * Props:
 * - formData: the shared wizard state (lifted to App)
 * - updateFormData: callback to merge new values into the shared state
 * - goNext: callback to advance to the next step
 */
function StepOne({ formData, updateFormData, goNext }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(stepOneSchema),
    mode: "onChange", // validate as the user types for real-time feedback
    defaultValues: {
      firstName: formData.firstName,
      lastName: formData.lastName,
      dob: formData.dob,
    },
  });

  // On valid submit, merge this step's data into the global form state
  // and move on to the next step.
  const onSubmit = (data) => {
    updateFormData(data);
    goNext();
  };

  // Helper to compute the input's visual validation class (green/red border).
  const getInputClass = (fieldName, fieldValue) => {
    if (errors[fieldName]) return "form-input input-error";
    if (fieldValue) return "form-input input-valid";
    return "form-input";
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="step-form" noValidate>
      <h2 className="step-title">Personal Information</h2>
      <p className="step-subtitle">Let's start with the basics.</p>

      {/* First Name */}
      <div className="form-group">
        <label htmlFor="firstName" className="form-label">
          First Name
        </label>
        <input
          id="firstName"
          type="text"
          placeholder="Enter your first name"
          aria-label="First Name"
          aria-invalid={errors.firstName ? "true" : "false"}
          className={getInputClass("firstName", formData.firstName)}
          {...register("firstName")}
        />
        {errors.firstName && (
          <span className="error-text" role="alert">
            {errors.firstName.message}
          </span>
        )}
      </div>

      {/* Last Name */}
      <div className="form-group">
        <label htmlFor="lastName" className="form-label">
          Last Name
        </label>
        <input
          id="lastName"
          type="text"
          placeholder="Enter your last name"
          aria-label="Last Name"
          aria-invalid={errors.lastName ? "true" : "false"}
          className={getInputClass("lastName", formData.lastName)}
          {...register("lastName")}
        />
        {errors.lastName && (
          <span className="error-text" role="alert">
            {errors.lastName.message}
          </span>
        )}
      </div>

      {/* Date of Birth */}
      <div className="form-group">
        <label htmlFor="dob" className="form-label">
          Date of Birth
        </label>
        <input
          id="dob"
          type="date"
          aria-label="Date of Birth"
          aria-invalid={errors.dob ? "true" : "false"}
          className={getInputClass("dob", formData.dob)}
          {...register("dob")}
        />
        {errors.dob && (
          <span className="error-text" role="alert">
            {errors.dob.message}
          </span>
        )}
      </div>

      <div className="button-row">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!isValid}
          aria-label="Go to next step"
        >
          Next
        </button>
      </div>
    </form>
  );
}

export default StepOne;
