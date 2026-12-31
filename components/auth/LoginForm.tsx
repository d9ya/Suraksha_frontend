
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import {
  type LoginDto,
  loginValidation,
} from "@/lib/dto/login.dto";

export function LoginForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginDto) => {
    setLoading(true);
    setMessage("");

    try {
    
      console.log("Login requested for:", data.email);

      
    } catch {
      setMessage("Unable to sign in. Please try again.");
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
          placeholder="Enter your email address"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          className="text-input"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email", loginValidation.email)}
        />

        {errors.email && (
          <p id="email-error" role="alert" className="input-error">
            {errors.email.message}
          </p>
        )}
      </div>

      
      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label htmlFor="password" className="input-label !mb-0">
            Password
          </label>

          <Link
            href="/forget-password"
            className="text-sm font-semibold text-primary hover:text-primary-dark"
          >
            Forgot password?
          </Link>
        </div>

        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
            className="text-input pr-16"
            aria-invalid={!!errors.password}
            aria-describedby={
              errors.password ? "password-error" : undefined
            }
            {...register("password", loginValidation.password)}
          />

          <button
            type="button"
            onClick={() => setShowPassword((previous) => !previous)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-3 my-auto h-10 px-2 text-sm font-semibold text-primary"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {errors.password && (
          <p id="password-error" role="alert" className="input-error">
            {errors.password.message}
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
        {loading ? "Signing in..." : "Sign in to Suraksha"}
      </button>

      
      <p className="pt-2 text-center text-sm text-body">
        Don't have an account?{" "}
        <Link
          href="/register"
          className="font-bold text-primary hover:underline"
        >
          Create account
        </Link>
      </p>
    </form>
  );
}
