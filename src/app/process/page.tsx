import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContextualCTA } from "@/components/ContextualCTA";
import { T } from "@/components/LanguageProvider";
import { FEE_MODELS, PROCESS_PHASES } from "@/data/process";
import { SITE_URL } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Process & Fees | From Feasibility to Construction",
  description:
    "Transparent five-phase architectural delivery process and commercial engagement models (fixed-fee, percentage of construction, and advisory sprints).",
  alternates: { canonical: `${SITE_URL}/process` },
};

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ name: "Process & Fees", path: "/process" }]} />

      <header className="mb-14 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
          <T en="Delivery Methodology" es="Metodología de Entrega" />
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-950">
          <T en="Process & Fee Structures" es="Proceso y Modelos de Honorarios" />
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-700">
          <T
            en="Predictable governance from early site feasibility through construction administration—engineered to protect capital, eliminate field rework, and achieve sustainability targets."
            es="Gobernanza predecible desde la factibilidad inicial hasta la administración de obra—diseñada para proteger el capital, eliminar retrabajos y alcanzar metas de sostenibilidad."
          />
        </p>
      </header>

      {/* 5 Phases */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-zinc-950">
          <T
            en="Five-Phase Delivery Sequence"
            es="Secuencia de Entrega en Cinco Fases"
          />
        </h2>
        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {PROCESS_PHASES.map((phase) => (
            <div
              key={phase.phase}
              className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span className="font-mono text-xs font-semibold text-zinc-600">
                  <T en="PHASE" es="FASE" /> {phase.phase} · {phase.duration}
                </span>
                <h3 className="mt-1 text-xl font-semibold text-zinc-950">
                  {phase.title}
                </h3>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-zinc-700">
                  {phase.description}
                </p>
              </div>
              <div className="lg:col-span-4">
                <p className="text-[11px] font-semibold tracking-wider text-zinc-600 uppercase">
                  <T en="Deliverables" es="Entregables" />
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-zinc-700">
                  {phase.deliverables.map((d) => (
                    <li key={d}>— {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fee Models */}
      <section className="mt-16">
        <h2 className="text-2xl font-semibold text-zinc-950">
          <T en="Engagement & Fee Models" es="Modelos de Contratación y Honorarios" />
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEE_MODELS.map((model) => (
            <div
              key={model.name}
              className="flex flex-col justify-between border border-zinc-200 bg-zinc-50 p-6"
            >
              <div>
                <h3 className="text-lg font-semibold text-zinc-950">
                  {model.name}
                </h3>
                <p className="mt-2 text-xs font-semibold text-zinc-600">
                  {model.structure}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                  {model.details}
                </p>
              </div>
              <p className="mt-6 border-t border-zinc-200 pt-4 text-xs text-zinc-600">
                <strong className="text-zinc-950">
                  <T en="Best for:" es="Ideal para:" />
                </strong>{" "}
                {model.bestFor}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-16">
        <ContextualCTA
          title="Ready to Scope Phase 01 Feasibility?"
          titleEs="¿Listo para Estructurar la Fase 01 de Factibilidad?"
          description="Share your site parameters or organizational goals and receive a clear phased proposal."
          descriptionEs="Comparta los parámetros de su sitio u objetivos organizacionales y reciba una propuesta clara por fases."
          serviceLink={{
            href: "/services",
            label: "Explore All Services",
            labelEs: "Explorar Servicios",
          }}
        />
      </div>
    </div>
  );
}
