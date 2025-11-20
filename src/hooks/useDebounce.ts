import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // set up the timer: wait `delay` ms, then update debouncedValue
    const timerId = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // cleanup: if value or delay changes before `delay` ms,
    // cancel the previous timer (core debouncing behavior)
    return () => {
      window.clearTimeout(timerId);
    };
  }, [value, delay]);

  return debouncedValue;
}