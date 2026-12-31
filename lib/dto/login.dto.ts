
import type { RegisterOptions } from "react-hook-form";

export type LoginDto = {
  email: string;
  password: string;
};

export const loginValidation: {
  email: RegisterOptions<LoginDto, "email">;
  password: RegisterOptions<LoginDto, "password">;
} = {
  email: {
    required: "Enter your email address.",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Enter a valid email address.",
    },
  },

  password: {
    required: "Enter your password.",
  },
};
