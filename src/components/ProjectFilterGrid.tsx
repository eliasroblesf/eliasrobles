"use client";

import { useState } from "react";
import { Project, Region } from "@/types/studio";
import { useLanguage } from "./LanguageProvider";
import { ProjectCard } from "./ProjectCard";

const REGIONS: { value: "All" | Region; en: string; es: string }[] = [
  { value: "All", en: "All", es: "Todos" },
  { value: "Middle East", en: "Middle East", es: "Medio Oriente" },
  { value: "Americas", en: "Americas", es: "América" },
];

export function ProjectFilterGrid({ projects }: { projects: Project[] }) {
  const { lang } = useLanguage();
  const isEs = lang === "es";
  const [selectedRegion, setSelectedRegion] = useState<"All" | Region>("All");
  const [query, setQuery] = useState("");

  const filtered = projects.filter((p) => {
    const matchesRegion =
      selectedRegion === "All" || p.region === selectedRegion;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.typology.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q);
    return matchesRegion && matchesQuery;
  });

  return (
    <div>
      <div
        className="mb-10 flex flex-col gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-center md:justify-between"
        role="group"
        aria-label={isEs ? "Filtrar proyectos" : "Filter projects"}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs font-semibold tracking-[0.16em] text-zinc-600 uppercase">
            {isEs ? "Región:" : "Region:"}
          </span>
          {REGIONS.map((region) => {
            const active = selectedRegion === region.value;
            return (
              <button
                key={region.value}
                type="button"
                onClick={() => setSelectedRegion(region.value)}
                aria-pressed={active}
                className={
                  active
                    ? "border border-zinc-950 bg-zinc-950 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase"
                    : "border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold tracking-wider text-zinc-700 uppercase transition-colors hover:border-zinc-950 hover:text-zinc-950"
                }
              >
                {isEs ? region.es : region.en}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <label htmlFor="project-search" className="sr-only">
            {isEs
              ? "Buscar proyectos por nombre, tipología o ubicación"
              : "Search projects by name, typology, or location"}
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isEs
                ? `Buscar en ${projects.length} proyectos...`
                : `Search ${projects.length} projects...`
            }
            className="w-full border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none md:w-64"
          />
          <span className="shrink-0 text-xs text-zinc-600">
            {filtered.length} / {projects.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, idx) => (
          <ProjectCard key={project.slug} project={project} priority={idx < 3} />
        ))}
      </div>
    </div>
  );
}
