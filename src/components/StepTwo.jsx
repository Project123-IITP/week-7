import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { stepTwoSchema } from "../schema/validationSchema";
import "./StepTwo.css";

/**
 * StepTwo
 * Collects Email, Password, and Confirm Password.
 * Includes show/hide toggles for both password fields using react-icons.
 *
 * Props:
 * - formData: shared wizard state
 * - updateFormData: merges new values into shared state
 * - goNext / goBack: step navigation callbacks
 */
function StepTwo({ formData, updateFormData, goNext, goBack }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(stepTwoSchema),
    mode: "onChange",
    defaultValues: {
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
    },
  });

  // Watch fields so we can compute live valid/error border styling.
  const watchedValues = watch();

  const onSubmit = (data) => {
    updateFormData(data);
    goNext();
  };

  const getInputClass = (fieldName) => {
    if (errors[fieldName]) return "form-input input-error";
    if (watchedValues[fieldName]) return "form-input input-valid";
    return "form-input";
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="step-form" noValidate>
      <h2 className="step-title">Account Credentials</h2>
      <p className="step-subtitle">Secure your account with a strong password.</p>

      {/* Email */}
      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          aria-label="Email"
          aria-invalid={errors.email ? "true" : "false"}
          className={getInputClass("email")}
          {...register("email")}
        />
        {errors.email && (
          <span className="error-text" role="alert">
            {errors.email.message}
          </span>
        )}
      </div>

      {/* Password */}
      <div className="form-group">
        <label htmlFor="password" className="form-label">
          Password
        </label>
        <div className="password-field">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Minimum 8 characters"
            aria-label="Password"
            aria-invalid={errors.password ? "true" : "false"}
            className={getInputClass("password")}
            {...register("password")}
          />
          <button
            type="button"
            className="toggle-visibility-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            tabIndex={0}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>
        {errors.password && (
          <span className="error-text" role="alert">
            {errors.password.message}
          </span>
        )}
      </div>

      {/* Confirm Password */}
      <div className="form-group">
        <label htmlFor="confirmPassword" className="form-label">
          Confirm Password
        </label>
        <div className="password-field">
          <input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Re-enter your password"
            aria-label="Confirm Password"
            aria-invalid={errors.confirmPassword ? "true" : "false"}
            className={getInputClass("confirmPassword")}
            {...register("confirmPassword")}
          />
          <button
            type="button"
            className="toggle-visibility-btn"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            aria-label={
              showConfirmPassword ? "Hide confirm password" : "Show confirm password"
            }
            tabIndex={0}
          >
            {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>
        {errors.confirmPassword && (
          <span className="error-text" role="alert">
            {errors.confirmPassword.message}
          </span>
        )}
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

export default StepTwo;
