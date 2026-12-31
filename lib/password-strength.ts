
export type PasswordScore = 0 | 1 | 2 | 3 | 4;

export function calculatePasswordStrength(
  password: string,
): PasswordScore {
  if (!password) return 0;

  const hasMinimumLength = password.length >= 8;
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /\d/.test(password);

  if (!hasMinimumLength || !hasLetter || !hasNumber) {
    return 1;
  }

  const hasExtraLength = password.length >= 12;

  const hasVariety =
    /[^A-Za-z0-9]/.test(password) ||
    (/[a-z]/.test(password) && /[A-Z]/.test(password));

  return (2 + Number(hasExtraLength) + Number(hasVariety)) as PasswordScore;
}
