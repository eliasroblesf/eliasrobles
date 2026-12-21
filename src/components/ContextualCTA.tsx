"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export function ContextualCTA({
  title,
  titleEs,
  description,
  descriptionEs,
  serviceLink,
  ctaLabel = "Book a Consultation",
  ctaLabelEs = "Agendar Consulta",
}: {
  title: string;
  titleEs?: string;
  description: string;
  descriptionEs?: string;
  serviceLink?: { href: string; label: string; labelEs?: string };
  ctaLabel?: string;
  ctaLabelEs?: string;
}) {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  return (
    <section className="border border-zinc-950 bg-zinc-950 p-8 text-white lg:p-12">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight">
            {isEs && titleEs ? titleEs : title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            {isEs && descriptionEs ? descriptionEs : description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {serviceLink && (
            <Link
              href={serviceLink.href}
              className="border border-zinc-600 px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-white"
            >
              {isEs && serviceLink.labelEs
                ? serviceLink.labelEs
                : serviceLink.label}
            </Link>
          )}
          <Link
            href="/contact"
            className="bg-white px-6 py-3 text-xs font-semibold tracking-wider text-zinc-950 uppercase transition-colors hover:bg-zinc-200"
          >
            {isEs ? ctaLabelEs : ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
