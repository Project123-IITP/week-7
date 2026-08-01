import { FiCheckCircle } from "react-icons/fi";
import "./Success.css";

/**
 * Success
 * Final confirmation screen shown after a successful registration.
 * Displays the submitted user's full name and offers a button to
 * reset the wizard and start a new registration.
 *
 * Props:
 * - formData: shared wizard state (used to greet the user by name)
 * - onRestart: resets the wizard back to Step 1 with an empty form
 */
function Success({ formData, onRestart }) {
  return (
    <div className="success-wrapper">
      <FiCheckCircle className="success-icon" aria-hidden="true" />
      <h2 className="success-title">Registration Successful</h2>
      <p className="success-message">
        Welcome aboard, <strong>{formData.firstName} {formData.lastName}</strong>!
        Your account has been created successfully.
      </p>
      <button
        type="button"
        className="btn btn-primary success-btn"
        onClick={onRestart}
        aria-label="Register another user"
      >
        Register Another User
      </button>
    </div>
  );
}

export default Success;
