"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ErLogo } from "./ErLogo";
import { useLanguage } from "./LanguageProvider";

type SocialLinks = {
  linkedin: string;
  youtube: string;
  facebook: string;
  instagram: string;
  x: string;
  tiktok: string;
};

const INITIAL_SOCIAL: SocialLinks = {
  linkedin: "https://www.linkedin.com",
  youtube: "https://www.youtube.com",
  facebook: "https://www.facebook.com",
  instagram: "https://www.instagram.com",
  x: "https://x.com",
  tiktok: "https://www.tiktok.com",
};

export function Footer() {
  const { lang } = useLanguage();
  const isEs = lang === "es";
  const [social, setSocial] = useState<SocialLinks>(INITIAL_SOCIAL);

  useEffect(() => {
    fetch("/api/social", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.socialLinks) {
          setSocial((prev) => ({ ...prev, ...data.socialLinks }));
        }
      })
      .catch(() => {});
  }, []);

  const socialItems = [
    {
      name: "LinkedIn",
      href: social.linkedin || "https://www.linkedin.com",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: social.youtube || "https://www.youtube.com",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: social.facebook || "https://www.facebook.com",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: social.instagram || "https://www.instagram.com",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "X",
      href: social.x || "https://x.com",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "TikTok",
      href: social.tiktok || "https://www.tiktok.com",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 text-zinc-700">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <ErLogo className="h-8 w-8" />
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-zinc-950 uppercase">
                  ER Regenerative Architecture
                </p>
                <p className="text-xs text-zinc-600">
                  Dr. Elías Robles Fernández, DBA, AIA, CFIA, LEED AP BD+C
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-600">
              {isEs
                ? "Diseño arquitectónico regenerativo, estrategia operativa en megaproyectos y formación ejecutiva internacional en Medio Oriente, América, Europa y África."
                : "Architectural design, giga-project operational strategy, and executive corporate education across the Middle East, Americas, Europe, and Africa."}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-zinc-700">
              <span>{isEs ? "Riad, Arabia Saudita" : "Riyadh, Saudi Arabia"}</span>
              <span aria-hidden="true">·</span>
              <span>San José, Costa Rica</span>
              <span aria-hidden="true">·</span>
              <span>EN / ES / IT</span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-950 uppercase">
              {isEs ? "Práctica" : "Practice"}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/projects" className="hover:text-zinc-950">
                  {isEs ? "Proyectos" : "Projects"}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-zinc-950">
                  {isEs ? "Servicios" : "Services"}
                </Link>
              </li>
              <li>
                <Link href="/training" className="hover:text-zinc-950">
                  {isEs ? "Formación y Cursos" : "Training & Courses"}
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-zinc-950">
                  {isEs ? "Proceso y Honorarios" : "Process & Fees"}
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-zinc-950">
                  {isEs ? "Investigación" : "Research & Insights"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-zinc-950">
                  {isEs ? "Perfil y Credenciales" : "About & Credentials"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-950 uppercase">
              {isEs ? "Contacto Directo" : "Direct Contact"}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="mailto:ELIAS@ELIASROBLES.COM"
                  className="font-medium text-zinc-950 underline-offset-4 hover:underline"
                >
                  ELIAS@ELIASROBLES.COM
                </a>
              </li>
              <li>KSA WhatsApp: +966 56 8613551</li>
              <li>CR WhatsApp: +506 88814955</li>
              <li className="pt-2">
                <Link
                  href="/contact"
                  className="inline-block border border-zinc-950 px-4 py-2 text-xs font-semibold tracking-wider text-zinc-950 uppercase transition-colors hover:bg-zinc-950 hover:text-white"
                >
                  {isEs ? "Solicitar Propuesta" : "Request Proposal"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Centered Social Media Section */}
        <div className="mt-12 flex flex-col items-center border-t border-zinc-200 pt-10 text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-zinc-600 uppercase">
            {isEs ? "Redes Sociales" : "Connect"}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            {socialItems.map((item) => {
              const safeHref = item.href.startsWith("http")
                ? item.href
                : `https://${item.href}`;
              return (
                <a
                  key={item.name}
                  href={safeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="flex h-10 w-10 items-center justify-center border border-zinc-300 bg-white text-zinc-800 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
                >
                  {item.icon}
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-zinc-200 pt-8 text-xs text-zinc-600 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} ER Regenerative Architecture — Dr.
            Elías Robles Fernández.{" "}
            {isEs ? "Todos los derechos reservados." : "All rights reserved."}
          </p>
          <div className="flex gap-6">
            <Link href="/admin" className="font-semibold text-zinc-800 hover:text-zinc-950">
              Admin
            </Link>
            <Link href="/sitemap.xml" className="hover:text-zinc-950">
              Sitemap
            </Link>
            <Link href="/robots.txt" className="hover:text-zinc-950">
              Robots
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
