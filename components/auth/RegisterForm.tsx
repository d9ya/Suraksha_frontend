
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";

import {
  type RegisterDto,
  registerValidation,
} from "@/lib/dto/register.dto";

import { PasswordStrength } from "./PasswordStrength";

export function RegisterForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    control,
    trigger,
    formState: { errors, touchedFields },
  } = useForm<RegisterDto>({
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = useWatch({
    control,
    name: "password",
  }) ?? "";

  useEffect(() => {
    if (touchedFields.confirmPassword) {
      void trigger("confirmPassword");
    }
  }, [password, touchedFields.confirmPassword, trigger]);

  const onSubmit = async (data: RegisterDto) => {
    setLoading(true);
    setMessage("");

    try {
      console.log("Registration details:", {
        name: data.name,
        email: data.email,
      });



    } catch {
      setMessage("Something went wrong. Please try again.");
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
      {/* FULL NAME */}
      <div>
        <label htmlFor="name" className="input-label">
          Full name
        </label>

        <input
          id="name"
          type="text"
          placeholder="Enter your full name"
          autoComplete="name"
          className="text-input"
          aria-invalid={!!errors.name}
          {...register("name", registerValidation.name)}
        />

        {errors.name && (
          <p role="alert" className="input-error">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* EMAIL */}
      <div>
        <label htmlFor="email" className="input-label">
          Email address
        </label>

        <input
          id="email"
          type="email"
          placeholder="Enter your email address"
          autoComplete="email"
          className="text-input"
          aria-invalid={!!errors.email}
          {...register("email", registerValidation.email)}
        />

        {errors.email && (
          <p role="alert" className="input-error">
            {errors.email.message}
          </p>
        )}
      </div>

      
      <div>
        <label htmlFor="password" className="input-label">
          Password
        </label>

        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            autoComplete="new-password"
            className="text-input pr-16"
            aria-invalid={!!errors.password}
            {...register("password", registerValidation.password)}
          />

          <button
            type="button"
            onClick={() => setShowPassword((previous) => !previous)}
            className="absolute inset-y-0 right-3 my-auto h-10 px-2 text-sm font-semibold text-primary"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className="mt-3">
          <PasswordStrength
            id="password-strength"
            password={password}
          />
        </div>

        {errors.password ? (
          <p role="alert" className="input-error">
            {errors.password.message}
          </p>
        ) : (
          <p className="mt-2 text-sm text-body">
            Use at least 8 characters, including a letter and a number.
          </p>
        )}
      </div>

     
      <div>
        <label htmlFor="confirmPassword" className="input-label">
          Confirm password
        </label>

        <div className="relative">
          <input
            id="confirmPassword"
            type={showConfirm ? "text" : "password"}
            placeholder="Enter your password again"
            autoComplete="new-password"
            className="text-input pr-16"
            aria-invalid={!!errors.confirmPassword}
            {...register(
              "confirmPassword",
              registerValidation.confirmPassword
            )}
          />

          <button
            type="button"
            onClick={() => setShowConfirm((previous) => !previous)}
            className="absolute inset-y-0 right-3 my-auto h-10 px-2 text-sm font-semibold text-primary"
          >
            {showConfirm ? "Hide" : "Show"}
          </button>
        </div>

        {errors.confirmPassword && (
          <p role="alert" className="input-error">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      
      {message && (
        <div
          role="status"
          className="rounded-xl bg-purple-50 p-3 text-sm text-primary-dark"
        >
          {message}
        </div>
      )}

      
      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary min-h-12 w-full"
      >
        {loading ? "Creating account..." : "Create Suraksha account"}
      </button>
    </form>
  );
}
