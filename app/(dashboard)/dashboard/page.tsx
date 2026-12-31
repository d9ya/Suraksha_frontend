
"use client";

import { useState } from "react";

export default function DashboardPage() {
  const [showSOSMessage, setShowSOSMessage] = useState(false);

  return (
    <div className="mx-auto max-w-7xl space-y-7">

     
      <section>
        <p className="text-sm font-semibold tracking-wider text-purple-600">
          YOUR PERSONAL SAFETY SPACE
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Namaste, Diya! 
        </h1>

        <p className="mt-2 text-gray-500">
          Your safety matters. Stay connected and stay prepared.
        </p>
      </section>

      
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green-100 bg-green-50 p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl">
            🛡️
          </div>

          <div>
            <h2 className="font-bold text-green-800">
              Safety Status
            </h2>
            <p className="text-sm text-green-700">
              No emergency has been initiated.
            </p>
          </div>
        </div>

        <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
          Ready
        </span>
      </section>

      
      <section className="grid gap-6 lg:grid-cols-2">

        
        <div className="flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-purple-900 to-purple-600 p-8 text-center text-white">
          <p className="text-sm font-semibold tracking-widest text-purple-200">
            EMERGENCY ASSISTANCE
          </p>

          <button
            type="button"
            onClick={() => setShowSOSMessage(true)}
            className="my-7 flex h-36 w-36 flex-col items-center justify-center rounded-full border-8 border-white/30 bg-red-600 shadow-xl transition hover:scale-105 hover:bg-red-700"
          >
            <span className="text-4xl font-black">SOS</span>
            <span className="text-xs font-bold">EMERGENCY</span>
          </button>

          <h2 className="text-xl font-bold">
            Need Help?
          </h2>

          <p className="mt-2 text-sm text-purple-100">
            Emergency assistance at your fingertips.
          </p>

          {showSOSMessage && (
            <div role="alert" className="mt-4 rounded-xl bg-white p-3 text-sm text-purple-900">
              Demo only. No emergency alert was sent.
              <button
                type="button"
                onClick={() => setShowSOSMessage(false)}
                className="ml-2 font-bold underline"
              >
                Close
              </button>
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-purple-100 bg-white p-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📍</span>
            <div>
              <h2 className="text-xl font-bold">My Location</h2>
              <p className="text-sm text-gray-500">
                Your location sharing status
              </p>
            </div>
          </div>

          <div className="mt-6 flex min-h-52 items-center justify-center rounded-2xl bg-purple-50">
            <div className="text-center">
              <span className="text-5xl">🗺️</span>
              <p className="mt-3 font-semibold text-purple-800">
                Location not connected
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Location services are not enabled.
              </p>
            </div>
          </div>
        </div>
      </section>

     
      <section>
        <h2 className="text-xl font-bold">Quick Actions</h2>
        <p className="mt-1 text-sm text-gray-500">
          Access your important safety features.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { icon: "👥", title: "Trusted Contacts", description: "Manage emergency contacts" },
            { icon: "📍", title: "Live Location", description: "Check location sharing" },
            { icon: "🛡️", title: "Safety Tips", description: "Learn safety practices" },
            { icon: "👤", title: "My Profile", description: "Manage your profile" },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-purple-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-3xl">{item.icon}</span>
              <h3 className="mt-4 font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

    
      <section className="rounded-2xl border border-purple-100 bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Trusted Contacts</h2>
          <span className="text-sm font-semibold text-purple-700">
            2 sample contacts
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            { name: "Mom", relation: "Family member", icon: "👩" },
            { name: "Best Friend", relation: "Friend", icon: "👩‍🦰" },
          ].map((contact) => (
            <div key={contact.name} className="flex items-center gap-3 rounded-xl bg-purple-50 p-4">
              <span className="text-3xl">{contact.icon}</span>
              <div>
                <p className="font-bold">{contact.name}</p>
                <p className="text-sm text-gray-500">{contact.relation}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-gray-400">
          Sample data. Connect your contacts feature to display real contacts.
        </p>
      </section>

     
      <footer className="border-t border-purple-100 py-5 text-center text-sm text-gray-400">
        © 2026 Suraksha. Your safety matters. Always.
      </footer>
    </div>
  );
}
