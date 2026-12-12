/* eslint-disable @typescript-eslint/no-explicit-any */
export default function debounce<Args extends any[]>(
  fn: (...args: Args) => void,
  delay: number,
): (...args: Args) => void {
  let timerId: ReturnType<typeof setTimeout> | undefined;

  return function (this: any, ...args: Args): void {
    if (timerId) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
