
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  type ForgetPasswordDto,
  forgetPasswordValidation,
} from "@/lib/dto/forget-password.dto";

export function ForgetPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordDto>({
    mode: "onTouched",
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgetPasswordDto) => {
    setLoading(true);
    setMessage("");

    try {
    
      console.log("Recovery requested for:", data.email);

      setMessage(
        "Your email is valid. Password recovery will be available after backend integration."
      );
    } catch {
      setMessage("Unable to process your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
    >
      <div>
        <label htmlFor="email" className="input-label">
          Email address
        </label>

        <input
          id="email"
          type="email"
          placeholder="Enter your registered email"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          className="text-input"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email", forgetPasswordValidation.email)}
        />

        {errors.email && (
          <p id="email-error" role="alert" className="input-error">
            {errors.email.message}
          </p>
        )}
      </div>

      {message && (
        <div
          role="status"
          className="rounded-xl border border-purple-200 bg-purple-50 p-3 text-sm leading-6 text-primary-dark"
        >
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary min-h-12 w-full"
      >
        {loading ? "Processing..." : "Continue to recovery"}
      </button>
    </form>
  );
}
