
export function matchFields<T extends Record<string, unknown>>(
  values: T,
  field: keyof T,
  matchingField: keyof T,
): boolean {
  return values[field] === values[matchingField];
}
