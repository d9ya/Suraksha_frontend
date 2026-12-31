
import type { Metadata } from "next";
import Link from "next/link";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password | Suraksha",
  description: "Request password recovery for your Suraksha account.",
};

export default function ForgetPasswordPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-2xl">
          🔐
        </div>

        <h2 className="text-3xl font-bold text-heading">
          Forgot your password?
        </h2>

        <p className="mt-2 leading-7 text-body">
          Enter your registered email address to begin the password
          recovery process.
        </p>
      </div>

      <ForgetPasswordForm />

      <p className="mt-6 text-center text-sm text-body">
        Remember your password?{" "}
        <Link
          href="/login"
          className="font-bold text-primary hover:underline"
        >
          Back to login
        </Link>
      </p>
    </div>
  );
}
