# Prompts.md

This file documents the AI-assisted development process for the **Registration Wizard** project, including the key prompts used to design, build, and refine the application.

---

### 1. Initial project scaffold
> "Build a production-quality React application that implements a Multi-Step Registration Wizard using Vite, React Hook Form, Zod, and react-icons — no TypeScript, no Tailwind."

### 2. Defining the step structure
> "Design a 3-step wizard: Step 1 for personal info (first name, last name, DOB), Step 2 for account credentials (email, password, confirm password), and Step 3 as a review/submit screen."

### 3. Validation strategy
> "Set up Zod schemas for each step with real-time (onChange) validation via React Hook Form and the zodResolver, including a cross-field check that confirmPassword matches password."

### 4. State management approach
> "Lift all wizard form data into a single unified object in the top-level App component so that data is never lost when the user navigates back and forth between steps."

### 5. Progress bar UX
> "Create an animated progress bar component showing 'Step X of 3' along with a percentage-based fill (33%, 66%, 100%) and per-step completion indicators."

### 6. Password visibility toggle
> "Add show/hide toggle buttons for both the password and confirm password fields using the Eye and EyeOff icons from react-icons, with accessible aria-labels that update based on state."

### 7. Input validation styling
> "Style form inputs so that fields with errors show a red border with red error text below them, and valid fields show a green border, updating live as the user types."

### 8. Review step design
> "Build a review step that displays all previously entered information in a clean card layout, masking the password field with dots instead of showing plain text."

### 9. Success screen
> "Design a success screen with a large green checkmark icon, a 'Registration Successful' heading, the submitted user's name, and a button to reset the wizard and register another user."

### 10. Responsive & accessible UI polish
> "Make the entire wizard responsive across desktop, tablet, and mobile breakpoints, apply a blue gradient theme with a centered card layout, soft shadows, rounded corners, smooth transitions, and ensure proper labels, aria attributes, and full keyboard navigation support."

### 11. Deployment readiness
> "Prepare the project for one-click deployment to Vercel, including a vercel.json configuration and a professional README with setup and deployment instructions."

### 12. Final code quality pass
> "Review all components for duplicated logic, ensure consistent naming conventions, add explanatory comments for non-obvious logic, and confirm the project builds cleanly with `npm install` and `npm run dev`."

---

These prompts guided the iterative design and implementation of the wizard, from initial architecture through final polish and deployment preparation.
