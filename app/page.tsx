import Link from "next/link";

export default function HomePage() {
  return (
    <section className="rounded-2xl bg-indigo-900 px-8 py-16 text-white">
      <h1 className="max-w-xl text-4xl font-extrabold sm:text-5xl">Namaste. Stay safe with Surakhsha.</h1>
      <p className="mt-4 max-w-md text-indigo-100">Create an account or log in to get started with Surakhsha.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/register" className="rounded-md bg-amber-400 px-5 py-2.5 font-semibold text-indigo-950">Create account</Link>
        <Link href="/login" className="rounded-md border border-indigo-300 px-5 py-2.5 font-semibold">Log in</Link>
      </div>
    </section>
  );
}