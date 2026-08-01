import { z } from "zod";

/**
 * Step 1 Schema
 * Validates personal information: first name, last name, and date of birth.
 */
export const stepOneSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name is too long"),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name is too long"),
  dob: z
    .string()
    .min(1, "Date of birth is required")
    .refine((value) => {
      // Ensure the provided string is a valid, parseable date.
      const date = new Date(value);
      return !isNaN(date.getTime());
    }, "Please enter a valid date")
    .refine((value) => {
      // Ensure the date of birth is not in the future.
      const date = new Date(value);
      return date <= new Date();
    }, "Date of birth cannot be in the future"),
});

/**
 * Step 2 Schema
 * Validates account credentials: email, password, and confirm password.
 * Uses a cross-field refinement to ensure password and confirmPassword match.
 */
export const stepTwoSchema = z
  .object({
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Please enter a valid email address"
      ),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

/**
 * Full Schema
 * Combines all fields together — used for final validation on the review step
 * before final submission, ensuring the entire form is valid end-to-end.
 */
export const fullSchema = z
  .object({
    firstName: stepOneSchema.shape.firstName,
    lastName: stepOneSchema.shape.lastName,
    dob: stepOneSchema.shape.dob,
    email: stepTwoSchema._def.schema.shape.email,
    password: stepTwoSchema._def.schema.shape.password,
    confirmPassword: stepTwoSchema._def.schema.shape.confirmPassword,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
