# Registration Wizard

A modern, production-quality **3-step registration wizard** built with React and Vite. It features real-time validation with React Hook Form and Zod, a clean gradient UI, animated progress tracking, and a fully responsive layout.

---

## 📋 Project Overview

Registration Wizard walks a user through creating an account in three guided steps:

1. **Personal Information** — First name, last name, date of birth
2. **Account Credentials** — Email, password, confirm password (with show/hide toggles)
3. **Review & Submit** — A summary of all entered data before final submission

Upon successful submission, the user is greeted with a success screen and can choose to register another user, resetting the wizard completely.

All form state is lifted to the top-level `App` component, so data entered in any step is preserved when navigating back and forth between steps.

---

## ✨ Features

- ✅ 3-step guided registration flow with animated, accurate progress bar
- ✅ Real-time (on-change) validation powered by **React Hook Form** + **Zod**
- ✅ Green/red input borders reflecting live validation state
- ✅ Password visibility toggles using **react-icons**
- ✅ Cross-field validation ensuring Password and Confirm Password match
- ✅ Data persistence across steps — nothing is lost when going back
- ✅ Review step with masked password display
- ✅ Success screen with the submitted user's name and a "Register Another User" reset action
- ✅ Fully responsive: desktop, tablet, and mobile layouts
- ✅ Accessible: proper labels, `aria-*` attributes, keyboard navigation, focus states
- ✅ Modern enterprise-style UI: blue gradient theme, rounded cards, soft shadows, smooth transitions
- ✅ Clean, modular component architecture with no duplicated logic
- ✅ Deployment-ready for Vercel out of the box

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI library |
| Vite | Build tool & dev server |
| React Hook Form | Form state management |
| Zod | Schema-based validation |
| @hookform/resolvers | Connects Zod schemas to React Hook Form |
| react-icons | Eye / Eye-off / Check icons |
| Plain CSS | Styling (no Tailwind, no CSS-in-JS) |

---

## 🚀 Installation

Make sure you have **Node.js 18+** installed, then run:

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other available scripts

```bash
npm run build     # Build a production bundle into /dist
npm run preview    # Preview the production build locally
```

---

## 📦 Dependencies

**Runtime dependencies**

- `react` ^18.3.1
- `react-dom` ^18.3.1
- `react-hook-form` ^7.53.0
- `zod` ^3.23.8
- `@hookform/resolvers` ^3.9.0
- `react-icons` ^5.3.0

**Dev dependencies**

- `vite` ^5.4.8
- `@vitejs/plugin-react` ^4.3.1

---

## ☁️ Deployment (Vercel)

This project is pre-configured for zero-friction deployment on [Vercel](https://vercel.com):

1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will auto-detect the **Vite** framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. That's it!

A `vercel.json` file is included to make sure client-side routing (if extended in the future) falls back to `index.html` correctly.

Alternatively, deploy directly from your machine using the Vercel CLI:

```bash
npm install -g vercel
vercel
```

---

## 📁 Folder Structure

```
registration-wizard/
└── .github/
    ├── workflow
       └── deploy.yml
├── package.json
├── vite.config.js
├── vercel.json
├── index.html
├── README.md
├── Prompts.md
├── .gitignore
├── public/
│   └── vite.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── components/
    │   ├── ProgressBar.jsx
    │   ├── ProgressBar.css
    │   ├── StepOne.jsx
    │   ├── StepOne.css
    │   ├── StepTwo.jsx
    │   ├── StepTwo.css
    │   ├── StepThree.jsx
    │   ├── StepThree.css
    │   ├── Success.jsx
    │   └── Success.css
    ├── schema/
    │   └── validationSchema.js
    └── assets/
```

---

## 🧩 Component Architecture

- **`App.jsx`** — Owns the single source of truth (`formData`), current step index, and submission state. Passes data and callbacks down to each step.
- **`ProgressBar.jsx`** — Purely presentational; renders the step counter, percentage, animated bar, and step dots.
- **`StepOne.jsx` / `StepTwo.jsx`** — Each wraps its own `useForm` instance scoped to its own Zod schema, so validation errors are step-local while data is still merged into the shared parent state on successful "Next".
- **`StepThree.jsx`** — Read-only review of the complete `formData`, with the password masked.
- **`Success.jsx`** — Terminal state UI shown after submission; offers a full reset.

---

## ♿ Accessibility Notes

- All inputs have associated `<label>` elements and `aria-label` attributes.
- Invalid fields set `aria-invalid="true"`.
- Error messages use `role="alert"` so they are announced by screen readers.
- All interactive elements (inputs, buttons, toggles) are reachable and operable via keyboard (Tab / Shift+Tab / Enter).
- The password visibility toggle buttons are focusable and have descriptive `aria-label`s that update based on state.

---

## 📄 License

This project was generated for demonstration purposes and is free to use and modify.
