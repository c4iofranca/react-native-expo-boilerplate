import { useState } from "react";

/**
 * A simple custom hook to manage a counter state
 *
 *
 * @param {number} initialValue - The initial value of the counter
 * @returns {{
 *  count: number,
 *  increment: () => void,
 * decrement: () => void,
 * reset: () => void
 * }} An object containing the current count and functions to update it
 *
 * @example
 * const { count, increment, decrement, reset } = useCounter(10)
 * increment(); // count is now 11
 */
export function useCounter(initialValue: number = 0) {
  const [count, setCount] = useState<number>(initialValue);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}
