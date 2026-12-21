import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContextualCTA } from "@/components/ContextualCTA";
import { CourseCatalog } from "@/components/CourseCatalog";
import { T } from "@/components/LanguageProvider";
import { SITE_URL } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Training & Courses | Executive Corporate Education",
  description:
    "Searchable database of 70+ corporate training tracks taught globally by Dr. Elías Robles Fernández across Architecture, ESG, IFMA FMP, Lean Six Sigma, Energy, HSE & AI.",
  alternates: { canonical: `${SITE_URL}/training` },
};

export default function TrainingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ name: "Training & Courses", path: "/training" }]} />

      <header className="mb-12 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
          <T
            en="Senior International Faculty · 1,000+ Delegates Trained"
            es="Facultad Internacional Senior · 1,000+ Ejecutivos Capacitados"
          />
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-950">
          <T
            en="Corporate Training & Executive Courses"
            es="Formación Corporativa y Cursos Ejecutivos"
          />
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-700">
          <T
            en="Delivered across Saudi Arabia, UAE, Europe, Africa, and the Americas for Tier-1 entities including ARAMCO, ADNOC, ROSHN, Qiddiya, Sipchem, Royal Commission, and Ministries of Defense and Interior—in English, Spanish, or Italian."
            es="Impartidos en Arabia Saudita, Emiratos Árabes Unidos, Europa, África y América para entidades Tier-1 como ARAMCO, ADNOC, ROSHN, Qiddiya, Sipchem, Royal Commission y Ministerios de Defensa e Interior—en inglés, español o italiano."
          />
        </p>
      </header>

      <CourseCatalog />

      <div className="mt-16">
        <ContextualCTA
          title="Commission a Bespoke Corporate Workshop or Certification Track"
          titleEs="Solicite un Taller Corporativo o Programa de Certificación a la Medida"
          description="Every program can be customized around your organization's live projects, SOPs, and competency frameworks—in-person or live online."
          descriptionEs="Cada programa se adapta a los proyectos reales, procedimientos y marcos de competencia de su organización—presencial o en vivo en línea."
          serviceLink={{
            href: "/services/corporate-training-faculty",
            label: "Training Methodology",
            labelEs: "Metodología Formativa",
          }}
          ctaLabel="Request Training Proposal"
          ctaLabelEs="Solicitar Propuesta Formativa"
        />
      </div>
    </div>
  );
}
