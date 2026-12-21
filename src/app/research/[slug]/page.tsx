import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BilingualArticleView } from "@/components/BilingualArticleView";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContextualCTA } from "@/components/ContextualCTA";
import { JsonLd } from "@/components/JsonLd";
import { RESEARCH_ARTICLES } from "@/data/research";
import { getAllResearchBySlug } from "@/lib/cms";
import { buildArticleSchema, SITE_URL } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return RESEARCH_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getAllResearchBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: `${SITE_URL}/research/${article.slug}` },
    openGraph: article.coverImage
      ? {
          title: article.title,
          description: article.metaDescription,
          type: "article",
          images: [
            {
              url: article.coverImage.src,
              width: article.coverImage.width,
              height: article.coverImage.height,
              alt: article.coverImage.alt,
            },
          ],
        }
      : undefined,
  };
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getAllResearchBySlug(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-4xl px-6 py-12 lg:px-10 lg:py-16">
      <JsonLd data={buildArticleSchema(article)} />
      <Breadcrumbs
        items={[
          { name: "Research", path: "/research" },
          { name: article.category, path: `/research/${article.slug}` },
        ]}
      />

      <BilingualArticleView article={article} />

      <div className="mt-16">
        <ContextualCTA
          title="Apply This Framework to Your Project"
          titleEs="Aplique Este Marco a su Proyecto"
          description="Schedule a technical review with Dr. Elías Robles Fernández to evaluate feasibility, energy performance, or team training."
          descriptionEs="Agende una revisión técnica con el Dr. Elías Robles Fernández para evaluar factibilidad, desempeño energético o formación de equipos."
          serviceLink={{
            href: "/services",
            label: "Explore Services",
            labelEs: "Explorar Servicios",
          }}
        />
      </div>
    </article>
  );
}
