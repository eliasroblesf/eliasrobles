"use client";

import Link from "next/link";
import { ErLogo } from "./ErLogo";
import { useLanguage } from "./LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

const NAV_LINKS = [
  { href: "/projects", en: "Projects", es: "Proyectos" },
  { href: "/services", en: "Services", es: "Servicios" },
  { href: "/training", en: "Training", es: "Formación" },
  { href: "/process", en: "Process", es: "Proceso" },
  { href: "/research", en: "Research", es: "Investigación" },
  { href: "/about", en: "About", es: "Perfil" },
];

export function Header() {
  const { lang } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2.5 sm:px-6 sm:py-3 lg:px-10">
        <Link
          href="/"
          className="group flex items-center gap-3.5 text-zinc-950"
          aria-label="ER Regenerative Architecture — Home"
        >
          <ErLogo className="h-12 w-12 shrink-0 sm:h-14 sm:w-14" />
          <div className="flex flex-col leading-none transition-opacity group-hover:opacity-70">
            <span className="text-xs font-semibold tracking-[0.22em] text-zinc-950 uppercase sm:text-[13px]">
              Elias Robles
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.18em] text-zinc-600 uppercase">
              {lang === "es"
                ? "Arquitectura Regenerativa"
                : "Regenerative Architecture"}
            </span>
          </div>
        </Link>

        {/* Primary Desktop Navigation: 7 standard HTML <a> links + EN|ES toggle right of About */}
        <nav aria-label="Primary Navigation" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm font-medium text-zinc-700">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-zinc-950"
                >
                  {lang === "es" ? link.es : link.en}
                </Link>
              </li>
            ))}
            <li>
              <LanguageToggle />
            </li>
            <li>
              <Link
                href="/contact"
                className="border border-zinc-950 bg-zinc-950 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-zinc-800"
              >
                {lang === "es" ? "Contacto" : "Contact"}
              </Link>
            </li>
          </ul>
        </nav>

        {/* Tablet & Mobile compact navigation + EN|ES toggle */}
        <nav
          aria-label="Mobile Navigation"
          className="flex items-center gap-2.5 lg:hidden"
        >
          <Link
            href="/projects"
            className="text-xs font-medium text-zinc-800 underline-offset-4 hover:underline"
          >
            {lang === "es" ? "Proyectos" : "Projects"}
          </Link>
          <Link
            href="/about"
            className="hidden text-xs font-medium text-zinc-800 underline-offset-4 hover:underline sm:inline"
          >
            {lang === "es" ? "Perfil" : "About"}
          </Link>
          <LanguageToggle />
          <Link
            href="/contact"
            className="bg-zinc-950 px-3 py-1.5 text-xs font-semibold tracking-wider text-white uppercase"
          >
            {lang === "es" ? "Contacto" : "Contact"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
