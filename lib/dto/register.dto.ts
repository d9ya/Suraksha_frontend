
import type { RegisterOptions } from "react-hook-form";
import { matchFields } from "./match.decorator";

export type RegisterDto = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export const registerValidation: {
  name: RegisterOptions<RegisterDto, "name">;
  email: RegisterOptions<RegisterDto, "email">;
  password: RegisterOptions<RegisterDto, "password">;
  confirmPassword: RegisterOptions<RegisterDto, "confirmPassword">;
} = {
  name: {
    required: "Enter your full name.",
    validate: (value) =>
      value.trim().length >= 2 ||
      "Please enter a valid full name.",
  },

  email: {
    required: "Enter your email address.",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Enter a valid email address.",
    },
  },

  password: {
    required: "Enter your password.",
    minLength: {
      value: 8,
      message: "Use at least 8 characters.",
    },
    maxLength: {
      value: 128,
      message: "Password cannot exceed 128 characters.",
    },
    validate: (value) =>
      (/[A-Za-z]/.test(value) && /\d/.test(value)) ||
      "Use at least one letter and one number.",
  },

  confirmPassword: {
    required: "Confirm your password.",
    validate: (value, formValues) =>
      matchFields(
        formValues,
        "password",
        "confirmPassword",
      ) ||
      value === formValues.password ||
      "Passwords don't match.",
  },
};
