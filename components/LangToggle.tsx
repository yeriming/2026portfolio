"use client";

import { useEffect, useState } from "react";

type Lang = "ko" | "en";

export default function LangToggle() {
  const [lang, setLang] = useState<Lang>("ko");

  useEffect(() => {
    setLang(document.documentElement.dataset.lang === "en" ? "en" : "ko");
  }, []);

  const choose = (next: Lang) => {
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next;
    try {
      localStorage.setItem("lang", next);
    } catch {}
    // Desktop and mobile headers each mount a toggle.
    window.dispatchEvent(new CustomEvent("langchange", { detail: next }));
  };

  useEffect(() => {
    const sync = (event: Event) => setLang((event as CustomEvent<Lang>).detail);
    window.addEventListener("langchange", sync);
    return () => window.removeEventListener("langchange", sync);
  }, []);

  return (
    <div className="type-nav flex shrink-0 gap-1" role="group" aria-label="Language">
      {(["ko", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => choose(code)}
          aria-pressed={lang === code}
          className={`rounded-full border px-2.5 py-0.5 text-[0.85rem] ${
            lang === code ? "border-text-primary bg-text-primary text-white" : "border-text-primary/30 text-text-primary"
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
