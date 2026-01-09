import { useMemo, useCallback } from "react";

export interface ValidationResult {
  isValid: boolean;
  isEmpty: boolean;
  isDuplicate: boolean;
  errorMessage: string | null;
}

export const useNameValidation = <T extends Record<string, any>>(
  items: T[],
  currentItemId: string | null = null,
  nameKey: keyof T = "name"
) => {
  const existingNames = useMemo(() => {
    return new Set(
      items
        .filter((item) => !currentItemId || item.id !== currentItemId)
        .map((item) => String(item[nameKey]).toLowerCase())
    );
  }, [items, currentItemId, nameKey]);

  const validate = useCallback(
    (name: string): ValidationResult => {
      const trimmed = name.trim();
      const isDuplicate = existingNames.has(trimmed.toLowerCase());
      const isEmpty = trimmed.length === 0;

      return {
        isValid: !isEmpty && !isDuplicate,
        isEmpty,
        isDuplicate,
        errorMessage: isDuplicate
          ? "A name with this value already exists"
          : isEmpty
          ? "Name cannot be empty"
          : null,
      };
    },
    [existingNames]
  );

  return { validate, existingNames };
};
