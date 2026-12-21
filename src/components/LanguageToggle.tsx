"use client";

import { useLanguage } from "./LanguageProvider";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center border border-zinc-300 bg-white text-[11px] font-semibold tracking-wider uppercase"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={
          lang === "en"
            ? "bg-zinc-950 px-2.5 py-1.5 text-white"
            : "px-2.5 py-1.5 text-zinc-600 transition-colors hover:text-zinc-950"
        }
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("es")}
        aria-pressed={lang === "es"}
        className={
          lang === "es"
            ? "bg-zinc-950 px-2.5 py-1.5 text-white"
            : "px-2.5 py-1.5 text-zinc-600 transition-colors hover:text-zinc-950"
        }
      >
        ES
      </button>
    </div>
  );
}
