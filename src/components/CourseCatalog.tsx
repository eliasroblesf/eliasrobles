"use client";

import { useState } from "react";
import { COURSE_CATEGORIES, COURSES } from "@/data/courses";
import { CourseCategory } from "@/types/studio";
import { useLanguage } from "./LanguageProvider";

export function CourseCatalog() {
  const { lang } = useLanguage();
  const isEs = lang === "es";
  const [selectedCategory, setSelectedCategory] = useState<"All" | CourseCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = COURSES.filter((c) => {
    const matchesCategory =
      selectedCategory === "All" || c.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.audience.toLowerCase().includes(q) ||
      (c.clientsOrContext && c.clientsOrContext.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 border-b border-zinc-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            aria-pressed={selectedCategory === "All"}
            className={
              selectedCategory === "All"
                ? "border border-zinc-950 bg-zinc-950 px-3.5 py-2 text-xs font-semibold tracking-wider text-white uppercase"
                : "border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold tracking-wider text-zinc-700 uppercase hover:border-zinc-950"
            }
          >
            {isEs ? `Todos (${COURSES.length})` : `All (${COURSES.length})`}
          </button>
          {COURSE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={
                  active
                    ? "border border-zinc-950 bg-zinc-950 px-3.5 py-2 text-xs font-semibold tracking-wider text-white uppercase"
                    : "border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold tracking-wider text-zinc-700 uppercase hover:border-zinc-950"
                }
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="w-full lg:w-72">
          <label htmlFor="course-search" className="sr-only">
            {isEs ? "Buscar cursos o clientes" : "Search courses or clients"}
          </label>
          <input
            id="course-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isEs
                ? "Filtrar por tema, cliente o rol..."
                : "Filter by topic, client, or role..."
            }
            className="w-full border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
          />
        </div>
      </div>

      <p className="mb-6 text-xs font-medium text-zinc-600">
        {isEs
          ? `Mostrando ${filtered.length} programas ejecutivos y técnicos`
          : `Displaying ${filtered.length} executive & technical programs`}
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((course) => (
          <div
            key={course.id}
            className="flex flex-col justify-between border border-zinc-200 bg-white p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] text-zinc-600 uppercase">
                <span>{course.category}</span>
                <span>{course.duration}</span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-zinc-950">
                {course.title}
              </h3>
              <p className="mt-2 text-xs text-zinc-700">
                <strong className="font-semibold text-zinc-950">
                  {isEs ? "Dirigido a:" : "Audience:"}
                </strong>{" "}
                {course.audience}
              </p>
            </div>
            {course.clientsOrContext && (
              <div className="mt-4 border-t border-zinc-100 pt-3 text-xs font-medium text-zinc-600">
                {isEs ? "Programa / Cliente:" : "Delivered / Track:"}{" "}
                {course.clientsOrContext}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
