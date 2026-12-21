import type { Metadata } from "next";
import { BilingualResearchList } from "@/components/BilingualResearchList";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { T } from "@/components/LanguageProvider";
import { getAllResearchArticles, readCmsStore } from "@/lib/cms";
import { SITE_URL } from "@/lib/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Research & Insights | Technical Architectural Briefs",
  description:
    "Evergreen technical research on passive desert architecture, Lean Six Sigma in giga-projects, neuroarchitecture, and LEED vs WELL vs EDGE ROI.",
  alternates: { canonical: `${SITE_URL}/research` },
};

export default async function ResearchIndexPage() {
  const articles = await getAllResearchArticles();
  const { linkedinPosts } = await readCmsStore();
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ name: "Research", path: "/research" }]} />

      <header className="mb-12 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
          <T en="Technical Publications" es="Publicaciones Técnicas" />
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-950">
          <T en="Research & Insights" es="Investigación y Artículos" />
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-700">
          <T
            en="Field-tested technical briefs addressing passive environmental design, giga-project delivery controls, neuroarchitecture, and ESG investment ROI."
            es="Artículos técnicos probados en campo sobre diseño ambiental pasivo, control de megaproyectos, neuroarquitectura y retorno de inversión ESG."
          />
        </p>
      </header>

      <BilingualResearchList articles={articles} />

      {linkedinPosts.length > 0 && (
        <section className="mt-16 border-t border-zinc-200 pt-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
            <T en="LinkedIn Feed" es="Noticias de LinkedIn" />
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-950">
            <T
              en="LinkedIn Posts & Executive Commentary"
              es="Publicaciones y Comentarios en LinkedIn"
            />
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {linkedinPosts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between border border-zinc-200 bg-zinc-50 p-6"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-zinc-600 uppercase">
                    LinkedIn · {post.publishedAt}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-zinc-950">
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
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700">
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
                  <T en="View Post on LinkedIn →" es="Ver Publicación en LinkedIn →" />
                </a>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
