import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContextualCTA } from "@/components/ContextualCTA";
import { JsonLd } from "@/components/JsonLd";
import { T } from "@/components/LanguageProvider";
import { ABOUT_DATA } from "@/data/about";
import { buildPersonSchema, SITE_URL } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About | Dr. Elías Robles Fernández — Architect & Faculty",
  description:
    "25+ years of international architecture, giga-project advisory, and corporate faculty leadership. DBA, 4 Master's degrees, AIA, CFIA, USGBC Faculty, Six Sigma Black Belt.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <JsonLd data={buildPersonSchema()} />
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />

      <header className="border-b border-zinc-200 pb-12">
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
          <T en="Principal & Founder" es="Director y Fundador" />
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          {ABOUT_DATA.name}
        </h1>
        <p className="mt-3 text-sm font-semibold text-zinc-700">
          {ABOUT_DATA.title}
        </p>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-zinc-700">
          <T
            en="Strategist and AIA/CFIA-licensed Architect with over 25 years of cross-continental experience bridging high-stakes technical execution and elite corporate education across the Americas, Europe, Africa, and the Middle East."
            es="Estratega y Arquitecto licenciado AIA/CFIA con más de 25 años de experiencia intercontinental uniendo la ejecución técnica de alta complejidad y la educación corporativa de élite en América, Europa, África y Medio Oriente."
          />
        </p>
      </header>

      {/* Degrees & Accreditations */}
      <section className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-950">
            <T
              en="Academic Degrees (1 Doctorate · 4 Master's)"
              es="Grados Académicos (1 Doctorado · 4 Maestrías)"
            />
          </h2>
          <div className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">
            {ABOUT_DATA.degrees.map((d) => (
              <div key={d.degree} className="py-4">
                <div className="text-sm font-semibold text-zinc-950">
                  {d.degree}
                </div>
                <div className="mt-0.5 text-xs text-zinc-600">
                  {d.institution}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-zinc-950">
            <T
              en="Licenses, Faculty & Accreditations"
              es="Licencias, Facultad y Acreditaciones"
            />
          </h2>
          <ul className="mt-6 space-y-2.5 border-y border-zinc-200 py-5 text-sm text-zinc-700">
            {ABOUT_DATA.accreditations.map((acc) => (
              <li key={acc} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-zinc-950">
                  —
                </span>
                <span>{acc}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-zinc-600">
            <T
              en="Supported by 33 university specializations and 180+ domain certifications spanning ESG, Project Finance, Civil/BIM, Neuroscience, Psychology, AI Engineering, and Cybersecurity."
              es="Respaldado por 33 especializaciones universitarias y más de 180 certificaciones en ESG, Finanzas de Proyectos, Civil/BIM, Neurociencia, Psicología, Ingeniería de IA y Ciberseguridad."
            />
          </p>
        </div>
      </section>

      {/* Enterprise Client Roster */}
      <section className="mt-16 border-t border-zinc-200 pt-14">
        <h2 className="text-2xl font-semibold text-zinc-950">
          <T
            en="Selected Enterprise, Government & Giga-Project Clients"
            es="Clientes Corporativos, Gubernamentales y Megaproyectos"
          />
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {ABOUT_DATA.clients.map((client) => (
            <div
              key={client}
              className="flex items-center justify-center border border-zinc-200 bg-zinc-50 px-3 py-4 text-center text-xs font-semibold text-zinc-800"
            >
              {client}
            </div>
          ))}
        </div>
      </section>

      <div className="mt-16">
        <ContextualCTA
          title="Work With Dr. Elías Robles Fernández"
          titleEs="Trabaje con el Dr. Elías Robles Fernández"
          description="Available globally with approved Saudi Arabian and USA Business Visas, operating fluently in English, Spanish, and Italian."
          descriptionEs="Disponible a nivel global con visas de negocios aprobadas para Arabia Saudita y EE. UU., operando con fluidez en inglés, español e italiano."
          serviceLink={{
            href: "/training",
            label: "View 70+ Courses",
            labelEs: "Ver 70+ Cursos",
          }}
        />
      </div>
    </div>
  );
}
