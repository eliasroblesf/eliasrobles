import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { T } from "@/components/LanguageProvider";
import { ABOUT_DATA } from "@/data/about";
import { buildArchitectureFirmSchema, SITE_URL } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact | Book a Feasibility Consultation or Proposal",
  description:
    "Request a proposal for regenerative architecture, BIM design, giga-project Lean advisory, ESG certification, or corporate training in Riyadh, Costa Rica, or globally.",
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <JsonLd data={buildArchitectureFirmSchema()} />
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />

      <header className="mb-12 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
          <T en="Direct Engagement" es="Contacto Directo" />
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-950">
          <T
            en="Book a Consultation or Request a Proposal"
            es="Agendar una Consulta o Solicitar Propuesta"
          />
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-700">
          <T
            en="Share your project typology, site location, or corporate training objectives below."
            es="Comparta la tipología de su proyecto, ubicación del sitio u objetivos de formación corporativa."
          />
        </p>
      </header>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <InquiryForm />
        </div>

        <aside className="space-y-6 border-t border-zinc-200 pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-950 uppercase">
              <T en="Direct Channels" es="Canales Directos" />
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-700">
              <li>
                <span className="block text-xs text-zinc-600">
                  <T en="Email" es="Correo Electrónico" />
                </span>
                <a
                  href={`mailto:${ABOUT_DATA.email}`}
                  className="font-semibold text-zinc-950 underline underline-offset-4"
                >
                  {ABOUT_DATA.email}
                </a>
              </li>
              <li>
                <span className="block text-xs text-zinc-600">
                  <T
                    en="Saudi Arabia (WhatsApp)"
                    es="Arabia Saudita (WhatsApp)"
                  />
                </span>
                <span className="font-medium text-zinc-950">
                  +966 56 8613551
                </span>
              </li>
              <li>
                <span className="block text-xs text-zinc-600">
                  Costa Rica (WhatsApp)
                </span>
                <span className="font-medium text-zinc-950">
                  +506 88814955
                </span>
              </li>
            </ul>
          </div>

          <div className="border-t border-zinc-200 pt-6">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-950 uppercase">
              <T en="Mobility & Languages" es="Movilidad e Idiomas" />
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-zinc-700">
              <T
                en="Riyadh, Saudi Arabia & San José, Costa Rica. Approved USA and Saudi Arabian Business Visas. Fluent in English, Spanish, and Italian."
                es="Riad, Arabia Saudita y San José, Costa Rica. Visas de negocios aprobadas para EE. UU. y Arabia Saudita. Fluido en inglés, español e italiano."
              />
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
