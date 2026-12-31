
import Image from "next/image";
import Link from "next/link";
import wallpaper from "@/public/image.jpg";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col lg:grid lg:grid-cols-[1fr_minmax(440px,38vw)]">
      
      <div className="fixed inset-0 -z-10">
        <Image
          src={wallpaper}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-purple-950/30" />
      </div>

     
      <header className="min-h-[30dvh] p-6 text-white lg:p-10">
        <Link
          href="/"
          className="inline-flex items-center gap-3 rounded-sm text-2xl font-bold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
            🛡️
          </span>
          Suraksha
        </Link>

        <div className="mt-10 hidden max-w-lg lg:block">
          <h1 className="text-5xl font-bold leading-tight">
            Your safety matters. Always.
          </h1>

          <p className="mt-5 max-w-md text-lg leading-8 text-white/90">
            Stay connected with the people you trust.
            Take a step towards a safer and more confident life
            with Suraksha.
          </p>
        </div>
      </header>

      
      <main className="relative -mt-6 flex flex-1 justify-center rounded-t-3xl bg-white px-6 py-10 shadow-2xl lg:mt-0 lg:min-h-dvh lg:items-center lg:rounded-l-3xl lg:rounded-tr-none lg:px-12">
        <div className="w-full max-w-md">
          {children}

          <p className="mt-8 text-center text-xs text-muted">
            © 2026 Suraksha. All rights reserved.
            </p>
        </div>
      </main>
    </div>
  );
}
