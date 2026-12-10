import { useState, useEffect } from "react";

/**
 * Custom hook that syncs state with browser localStorage.
 *
 * @param key - The localStorage key to store the value under
 * @param initialValue - Default value if nothing is stored yet
 * @returns A state tuple [value, setValue], just like useState
 *
 * @example
 * const [snippets, setSnippets] = useLocalStorage('my-snippets', []);
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedItem = localStorage.getItem(key);
      if (storedItem !== null) {
        return JSON.parse(storedItem);
      }
      return initialValue;
    } catch (error) {
      console.warn(`Could not read "${key}" from localStorage:`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Could not save "${key}" to localStorage:`, error);
    }
    // key is stable (never changes), but ESLint requires it in the dependency array
  }, [key, value]);

  return [value, setValue];
}
