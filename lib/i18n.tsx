export type L = { ko: string; en: string };

export const l = (ko: string, en: string): L => ({ ko, en });

/** Renders both languages; CSS on <html data-lang> shows one. Works in server components. */
export function T({ v }: { v: L }) {
  return (
    <>
      <span data-l="ko" lang="ko">
        {v.ko}
      </span>
      <span data-l="en" lang="en">
        {v.en}
      </span>
    </>
  );
}
