
"use client";

import { calculatePasswordStrength } from "@/lib/password-strength";

type PasswordStrengthProps = {
  password: string;
  id: string;
};

const strengthLevels = [
  { label: "", color: "bg-gray-200" },
  { label: "Weak", color: "bg-red-500" },
  { label: "Fair", color: "bg-orange-500" },
  { label: "Good", color: "bg-primary" },
  { label: "Strong", color: "bg-green-600" },
];

export function PasswordStrength({
  password,
  id,
}: PasswordStrengthProps) {
  const score = calculatePasswordStrength(password);
  const currentLevel = strengthLevels[score];

  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-1 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((bar) => (
          <span
            key={bar}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              bar <= score ? currentLevel.color : "bg-gray-200"
            }`}
          />
        ))}
      </div>

      <p
        id={id}
        role="status"
        aria-live="polite"
        className="min-w-[65px] text-right text-sm font-semibold text-body"
      >
        {currentLevel.label}
      </p>
    </div>
  );
}
