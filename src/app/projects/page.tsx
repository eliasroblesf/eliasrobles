import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { T } from "@/components/LanguageProvider";
import { ProjectFilterGrid } from "@/components/ProjectFilterGrid";
import { getAllProjects } from "@/lib/cms";
import { SITE_URL } from "@/lib/schema";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Projects | Regenerative Architecture & Master Planning",
  description:
    "Explore all 73 built and designed architectural commissions across the Middle East and the Americas—cultural, civic, educational, hospitality, and residential.",
  alternates: { canonical: `${SITE_URL}/projects` },
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ name: "Projects", path: "/projects" }]} />

      <header className="mb-12 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
          <T en="Portfolio Archive" es="Archivo de Portafolio" />
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-950">
          <T en="Architectural Projects" es="Proyectos Arquitectónicos" />
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-700">
          <T
            en="Complete archive of 73 built works, master plans, and bioclimatic commissions spanning Riyadh, Saudi Arabia, Costa Rica, and the United States."
            es="Archivo completo de 73 obras construidas, planes maestros y comisiones bioclimáticas en Riad (Arabia Saudita), Costa Rica y Estados Unidos."
          />
        </p>
      </header>

      <ProjectFilterGrid projects={projects} />
    </div>
  );
}
