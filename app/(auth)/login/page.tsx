
import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login | Suraksha",
  description: "Sign in to your Suraksha account.",
};

export default function LoginPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-2xl">
          🛡️
        </div>

        <h2 className="text-3xl font-bold text-heading">
          Welcome back!
        </h2>

        <p className="mt-2 text-body">
          Sign in to continue with Suraksha.
        </p>
      </div>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-body">
        New to Suraksha?{" "}
        <Link
          href="/register"
          className="font-bold text-primary hover:underline"
        >
          Join us
        </Link>
      </p>
    </div>
  );
}
