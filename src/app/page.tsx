import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContextualCTA } from "@/components/ContextualCTA";
import { JsonLd } from "@/components/JsonLd";
import { T } from "@/components/LanguageProvider";
import { ProjectCard } from "@/components/ProjectCard";
import { ABOUT_DATA } from "@/data/about";
import { SERVICES } from "@/data/services";
import { getAllProjects, readCmsStore } from "@/lib/cms";
import { buildArchitectureFirmSchema, SITE_URL } from "@/lib/schema";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "ER Regenerative Architecture | Architect, Faculty & Strategist",
  description:
    "Dr. Elías Robles Fernández — AIA & CFIA regenerative architecture, giga-project Lean strategy, and international corporate training across four continents.",
  alternates: { canonical: SITE_URL },
};

const STAT_ES: Record<string, string> = {
  "Years of Experience": "Años de Experiencia",
  "Corporate Programs Delivered": "Programas Corporativos",
  "Executive Delegates Trained": "Ejecutivos Capacitados",
  "Countries Delivered In": "Países con Proyectos",
};

const REGION_ES: Record<string, { name: string; detail: string }> = {
  "Middle East": {
    name: "Medio Oriente",
    detail:
      "Riad, Yeda, Jubail, Yanbu, Dammam, Khobar, Ras al Khair, Dubái, Abu Dabi — megaproyectos Visión 2030, energía, defensa y desarrollo inmobiliario.",
  },
  Americas: {
    name: "América",
    detail:
      "Costa Rica, EE. UU., México, Panamá, Bolivia, Uruguay, Argentina, Brasil — diseño arquitectónico, planes maestros urbanos y liderazgo en edificación verde.",
  },
  Europe: {
    name: "Europa",
    detail:
      "Noruega, Londres, París, Barcelona — consultoría en infraestructura sostenible, credenciales académicas y talleres ejecutivos.",
  },
  Africa: {
    name: "África",
    detail:
      "Angola (Luanda), Ghana — geociencia energética upstream, modelado de reservorios (Petrel) y gestión logística y portuaria.",
  },
};

export default async function HomePage() {
  const allProjects = await getAllProjects();
  const featuredProjects = allProjects.slice(0, 6);
  const { linkedinPosts } = await readCmsStore();

  return (
    <>
      <JsonLd data={buildArchitectureFirmSchema()} />

      {/* Full-Bleed Architectural Hero — ANDE Auditorium (LCP optimized) */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-zinc-950 text-white">
        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl items-center px-6 py-20 lg:min-h-[82vh] lg:px-10">
          {/* Full-bleed background photograph */}
          <Image
            src="/images/projects/ande-headquarters/auditorium-hero.jpg"
            alt="ANDE Auditorium sculptural white staircase and spider-fitted glass atrium at sunset in San José"
            width={1024}
            height={1023}
            priority
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* High-contrast architectural gradient scrim for WCAG AA legibility while showcasing the sunset atrium */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/65 to-zinc-950/15"
          />

          <div className="relative z-10 max-w-2xl">
            <p className="inline-block border border-white/25 bg-zinc-950/50 px-3 py-1 text-[11px] font-semibold tracking-[0.24em] text-zinc-200 uppercase backdrop-blur-sm">
              <T
                en="Riyadh · San José · Global Mobility"
                es="Riad · San José · Movilidad Global"
              />
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              <T
                en="Regenerative Architecture, Giga-Project Strategy & Executive Education"
                es="Arquitectura Regenerativa, Estrategia de Megaproyectos y Formación Ejecutiva"
              />
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-200">
              <T
                en="Led by Dr. Elías Robles Fernández (DBA, AIA, CFIA, USGBC Faculty, Six Sigma Black Belt)—bridging climate-responsive architecture with Lean operational excellence across the Middle East, Americas, Europe, and Africa."
                es="Dirigido por el Dr. Elías Robles Fernández (DBA, AIA, CFIA, USGBC Faculty, Six Sigma Black Belt)—uniendo arquitectura bioclimática con excelencia operativa Lean en Medio Oriente, América, Europa y África."
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-zinc-950 uppercase transition-colors hover:bg-zinc-200"
              >
                <T en="Explore Projects" es="Explorar Proyectos" />
              </Link>
              <Link
                href="/training"
                className="border border-white/70 bg-zinc-950/40 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm transition-colors hover:bg-white hover:text-zinc-950"
              >
                <T en="70+ Training Tracks" es="70+ Programas Formativos" />
              </Link>
            </div>
          </div>

          {/* Architectural Caption Plaque */}
          <Link
            href="/projects/ande-headquarters"
            className="absolute right-6 bottom-6 z-10 hidden border border-white/25 bg-zinc-950/75 px-5 py-3.5 text-right backdrop-blur-md transition-colors hover:border-white lg:right-10 lg:bottom-8 sm:block"
          >
            <span className="block text-[10px] font-semibold tracking-[0.2em] text-zinc-300 uppercase">
              <T en="Featured Built Work" es="Obra Construida Destacada" />
            </span>
            <span className="mt-1 block text-sm font-semibold text-white">
              <T
                en="ANDE Auditorium — San José, Costa Rica →"
                es="Auditorio ANDE — San José, Costa Rica →"
              />
            </span>
          </Link>
        </div>
      </section>

      {/* Metrics & Global Footprint Strip */}
      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-zinc-200 px-6 sm:grid-cols-4 sm:divide-x sm:divide-y-0 lg:px-10">
          {ABOUT_DATA.stats.map((stat) => (
            <div key={stat.label} className="py-8 sm:px-6 first:sm:pl-0">
              <div className="text-3xl font-semibold tracking-tight text-zinc-950">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium tracking-wider text-zinc-600 uppercase">
                <T en={stat.label} es={STAT_ES[stat.label] || stat.label} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Architectural Projects */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
              <T en="Selected Works" es="Obra Seleccionada" />
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950">
              <T en="Architectural Commissions" es="Comisiones Arquitectónicas" />
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-xs font-semibold tracking-[0.16em] text-zinc-950 uppercase underline underline-offset-4 hover:text-zinc-600"
          >
            <T
              en={`View All ${allProjects.length} Projects →`}
              es={`Ver los ${allProjects.length} Proyectos →`}
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Core Practice Pillars / Services */}
      <section className="border-t border-zinc-200 bg-zinc-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
              <T en="Capabilities" es="Capacidades" />
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950">
              <T
                en="Four Integrated Practice Pillars"
                es="Cuatro Pilares Integrados de Práctica"
              />
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              <T
                en="From schematic BIM design to giga-project operational controls and enterprise certification programs."
                es="Desde el diseño esquemático BIM hasta el control operativo de megaproyectos y certificaciones corporativas."
              />
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service, idx) => (
              <div
                key={service.slug}
                className="flex flex-col justify-between border border-zinc-200 bg-white p-8"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-zinc-600">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-zinc-950">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                    {service.tagline}
                  </p>
                </div>
                <div className="mt-6 pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-semibold tracking-[0.16em] text-zinc-950 uppercase underline underline-offset-4 hover:text-zinc-600"
                  >
                    <T en="Explore Scope & FAQs →" es="Ver Alcance y FAQs →" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Footprint & Enterprise Trust */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
              <T en="Four Continents" es="Cuatro Continentes" />
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950">
              <T
                en="Global Delivery Across Americas, Europe, Africa & Middle East"
                es="Presencia Global en América, Europa, África y Medio Oriente"
              />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700">
              <T
                en="Trusted by sovereign giga-projects, ministries, energy operators, and institutional developers across 15+ countries."
                es="Respaldado por megaproyectos soberanos, ministerios, operadores energéticos y desarrolladores institucionales en más de 15 países."
              />
            </p>
            <Link
              href="/about"
              className="mt-6 inline-block border border-zinc-950 px-5 py-3 text-xs font-semibold tracking-wider text-zinc-950 uppercase transition-colors hover:bg-zinc-950 hover:text-white"
            >
              <T en="Credentials & Bio" es="Credenciales y Perfil" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_DATA.regions.map((reg) => (
              <div key={reg.name} className="border border-zinc-200 p-6">
                <h3 className="text-sm font-semibold tracking-wider text-zinc-950 uppercase">
                  <T en={reg.name} es={REGION_ES[reg.name]?.name || reg.name} />
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-700">
                  <T
                    en={reg.detail}
                    es={REGION_ES[reg.name]?.detail || reg.detail}
                  />
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-14 md:grid-cols-3">
          {ABOUT_DATA.testimonials.map((t) => (
            <blockquote
              key={t.organization}
              className="flex flex-col justify-between border border-zinc-200 bg-zinc-50 p-6"
            >
              <p className="text-sm leading-relaxed text-zinc-800">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-4 border-t border-zinc-200 pt-3 text-xs">
                <div className="font-semibold text-zinc-950">{t.author}</div>
                <div className="text-zinc-600">{t.organization}</div>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* LinkedIn News & Field Updates */}
        {linkedinPosts.length > 0 && (
          <div className="mt-16 border-t border-zinc-200 pt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
                  <T en="LinkedIn Dispatches" es="Publicaciones en LinkedIn" />
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-zinc-950">
                  <T
                    en="Latest News & Field Updates"
                    es="Noticias y Actualizaciones Recientes"
                  />
                </h2>
              </div>
              <Link
                href="/research"
                className="text-xs font-semibold tracking-wider text-zinc-950 uppercase underline underline-offset-4"
              >
                <T en="All Insights →" es="Ver Todo →" />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {linkedinPosts.slice(0, 3).map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col justify-between border border-zinc-200 bg-white p-6"
                >
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-zinc-600 uppercase">
                      LinkedIn · {post.publishedAt}
                    </p>
                    <h3 className="mt-2 text-base font-semibold text-zinc-950">
                      <T
                        en={post.title}
                        es={
                          post.titleEs ||
                          (post.id === "li-seed-1"
                            ? "Conectando la Infraestructura de Megaproyectos con el Liderazgo Basado en Neurociencia"
                            : post.title)
                        }
                      />
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-700">
                      <T
                        en={post.summary}
                        es={
                          post.summaryEs ||
                          (post.id === "li-seed-1"
                            ? "Reflexiones sobre la impartición de programas ejecutivos de Lean Six Sigma y sostenibilidad en Arabia Saudita—alineando rigor técnico con excelencia operativa centrada en las personas."
                            : post.summary)
                        }
                      />
                    </p>
                  </div>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-xs font-semibold tracking-wider text-zinc-950 uppercase underline underline-offset-4"
                  >
                    <T en="Read on LinkedIn →" es="Ver en LinkedIn →" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <ContextualCTA
          title="Commission an Architectural Project or Executive Workshop"
          titleEs="Solicite un Proyecto Arquitectónico o Taller Ejecutivo"
          description="Available for architectural design, giga-project operational advisory, ESG certification, and bespoke corporate training worldwide."
          descriptionEs="Disponible para diseño arquitectónico, asesoría operativa en megaproyectos, certificación ESG y formación corporativa a nivel mundial."
          serviceLink={{
            href: "/process",
            label: "Review Process & Fees",
            labelEs: "Ver Proceso y Honorarios",
          }}
          ctaLabel="Book a Consultation"
          ctaLabelEs="Agendar Consulta"
        />
      </div>
    </>
  );
}
