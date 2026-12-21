import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContextualCTA } from "@/components/ContextualCTA";
import { T } from "@/components/LanguageProvider";
import { SERVICES } from "@/data/services";
import { SITE_URL } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Services | Architecture, Giga-Project Advisory & ESG",
  description:
    "Dedicated architectural design, BIM coordination, giga-project Lean strategy, LEED/WELL/EDGE certification, and corporate executive training.",
  alternates: { canonical: `${SITE_URL}/services` },
};

export default function ServicesIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />

      <header className="mb-12 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
          <T en="Advisory & Design Practice" es="Práctica de Diseño y Asesoría" />
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-950">
          <T en="Services & Capabilities" es="Servicios y Capacidades" />
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-700">
          <T
            en="Four integrated disciplines uniting AIA/CFIA architectural delivery, giga-project operational excellence, green building certification, and world-class corporate education."
            es="Cuatro disciplinas integradas que unen diseño arquitectónico AIA/CFIA, excelencia operativa en megaproyectos, certificación sostenible y formación ejecutiva internacional."
          />
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {SERVICES.map((service, idx) => (
          <section
            key={service.slug}
            className="flex flex-col justify-between border border-zinc-200 bg-white p-8"
          >
            <div>
              <span className="font-mono text-xs font-semibold text-zinc-600">
                0{idx + 1}
              </span>
              <h2 className="mt-2 text-2xl font-semibold text-zinc-950">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                {service.overview}
              </p>
              <ul className="mt-6 space-y-2 border-t border-zinc-100 pt-5 text-xs text-zinc-700">
                {service.scope.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-zinc-950">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-4">
              <Link
                href={`/services/${service.slug}`}
                className="inline-block border border-zinc-950 px-5 py-2.5 text-xs font-semibold tracking-wider text-zinc-950 uppercase transition-colors hover:bg-zinc-950 hover:text-white"
              >
                <T
                  en="View Scope, Timelines & FAQs →"
                  es="Ver Alcance, Plazos y FAQs →"
                />
              </Link>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-16">
        <ContextualCTA
          title="Need a Custom Scope Across Multiple Disciplines?"
          titleEs="¿Requiere un Alcance Integrado entre Múltiples Disciplinas?"
          description="Many clients combine architectural design with ESG certification or executive PMO training. Let's structure an integrated engagement."
          descriptionEs="Muchos clientes combinan diseño arquitectónico con certificación ESG o formación ejecutiva para su PMO. Estructuremos una propuesta integral."
          serviceLink={{
            href: "/training",
            label: "Browse 70+ Courses",
            labelEs: "Explorar 70+ Cursos",
          }}
        />
      </div>
    </div>
  );
}
