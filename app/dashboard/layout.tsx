
import type { ReactNode } from "react";
import Link from "next/link";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: "🏠" },
  { name: "My Location", href: "/location", icon: "📍" },
  { name: "Trusted Contacts", href: "/contacts", icon: "👥" },
  { name: "Safety Tips", href: "/safety-tips", icon: "🛡️" },
  { name: "Profile", href: "/profile", icon: "👤" },
  { name: "Settings", href: "/settings", icon: "⚙️" },
];

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8F7FC] md:flex">

     
      <aside className="w-full border-b border-purple-100 bg-white p-5 md:fixed md:inset-y-0 md:left-0 md:flex md:w-64 md:flex-col md:border-b-0 md:border-r">
        <Link href="/dashboard" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-2xl">
            🛡️
          </span>

          <span className="text-2xl font-bold text-purple-800">
            Suraksha
          </span>
        </Link>

        <p className="mb-4 mt-10 text-xs font-bold uppercase tracking-widest text-gray-400">
          Main Menu
        </p>

        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-purple-50 hover:text-purple-800"
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-auto hidden rounded-2xl bg-purple-50 p-4 md:block">
          <p className="font-bold text-purple-800">
            Stay Safe 💜
          </p>
          <p className="mt-2 text-xs leading-5 text-gray-500">
            Your safety matters. Stay connected with people you trust.
          </p>
        </div>
      </aside>

      
      <div className="min-w-0 flex-1 md:ml-64">
        <header className="flex items-center justify-between border-b border-purple-100 bg-white px-5 py-4 md:px-8">
          <div>
            <h2 className="font-bold text-gray-800">
              Personal Safety Dashboard
            </h2>
            <p className="text-xs text-gray-500">
              Welcome to Suraksha
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="rounded-full bg-purple-50 p-3"
            >
              🔔
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-800">
              D
            </div>
          </div>
        </header>

        <main className="p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
