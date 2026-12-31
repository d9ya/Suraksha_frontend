
import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account | Suraksha",
  description: "Create your Suraksha account.",
};

export default function RegisterPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-2xl">
          💜
        </div>

        <h2 className="text-3xl font-bold text-heading">
          Join Suraksha
        </h2>

        <p className="mt-2 text-body">
          Create your account and take a step towards feeling safer.
        </p>
      </div>

      <RegisterForm />

      <p className="mt-6 text-center text-sm text-body">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-primary hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
