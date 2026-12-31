
import type { RegisterOptions } from "react-hook-form";

export type ForgetPasswordDto = {
  email: string;
};

export const forgetPasswordValidation: {
  email: RegisterOptions<ForgetPasswordDto, "email">;
} = {
  email: {
    required: "Enter your email address.",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Enter a valid email address.",
    },
  },
};
