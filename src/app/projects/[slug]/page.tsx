import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContextualCTA } from "@/components/ContextualCTA";
import { JsonLd } from "@/components/JsonLd";
import { ProcessArtifact } from "@/components/ProcessArtifact";
import { PROJECTS } from "@/data/projects";
import { getServiceBySlug } from "@/data/services";
import { getAllProjectBySlug } from "@/lib/cms";
import { buildImageObjectSchema, SITE_URL } from "@/lib/schema";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getAllProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.name} — ${project.typology}`,
    description: project.summary,
    alternates: { canonical: `${SITE_URL}/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${project.typology} in ${project.location}`,
      description: project.summary,
      images: [
        {
          url: project.heroImage.src,
          width: project.heroImage.width,
          height: project.heroImage.height,
          alt: project.heroImage.alt,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getAllProjectBySlug(slug);
  if (!project) notFound();

  const parentService = getServiceBySlug(project.serviceSlug);

  return (
    <article className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <JsonLd data={buildImageObjectSchema(project)} />
      <Breadcrumbs
        items={[
          { name: "Projects", path: "/projects" },
          { name: project.name, path: `/projects/${project.slug}` },
        ]}
      />

      {/* Above the Fold: Single Semantic H1 + Crisp Metadata Strip + Full-Bleed Hero */}
      <header>
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
          {project.region} · {project.clientSector}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          {project.name} — {project.typology} in {project.location}
        </h1>

        <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-zinc-200 py-5 sm:grid-cols-3 lg:grid-cols-6">
          <div>
            <dt className="text-[11px] font-semibold tracking-wider text-zinc-600 uppercase">
              Area
            </dt>
            <dd className="mt-1 text-sm font-medium text-zinc-950">
              {project.area}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold tracking-wider text-zinc-600 uppercase">
              Year
            </dt>
            <dd className="mt-1 text-sm font-medium text-zinc-950">
              {project.year}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold tracking-wider text-zinc-600 uppercase">
              Location
            </dt>
            <dd className="mt-1 text-sm font-medium text-zinc-950">
              {project.location}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold tracking-wider text-zinc-600 uppercase">
              Status
            </dt>
            <dd className="mt-1 text-sm font-medium text-zinc-950">
              {project.status}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold tracking-wider text-zinc-600 uppercase">
              Sector
            </dt>
            <dd className="mt-1 text-sm font-medium text-zinc-950">
              {project.clientSector}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold tracking-wider text-zinc-600 uppercase">
              Standards
            </dt>
            <dd className="mt-1 text-sm font-medium text-zinc-950">
              {project.certifications.join(", ")}
            </dd>
          </div>
        </dl>

        <figure className="mt-8 overflow-hidden border border-zinc-200 bg-zinc-100">
          <Image
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            width={project.heroImage.width}
            height={project.heroImage.height}
            priority
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="max-h-[680px] w-full object-cover"
          />
          {project.heroImage.caption && (
            <figcaption className="border-t border-zinc-200 bg-white px-4 py-3 text-xs text-zinc-600">
              {project.heroImage.caption}
            </figcaption>
          )}
        </figure>
      </header>

      {/* Narrative Brief: Challenge, Constraints, Strategy, Outcomes */}
      <section className="mt-16 grid grid-cols-1 gap-10 border-b border-zinc-200 pb-16 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-zinc-950">01. Challenge</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
            {project.narrative.challenge}
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-zinc-950">
            02. Constraints
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
            {project.narrative.constraints}
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-zinc-950">03. Strategy</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
            {project.narrative.strategy}
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-zinc-950">04. Outcomes</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
            {project.narrative.outcomes}
          </p>
        </div>
      </section>

      {/* Process Proof Artifacts */}
      <section className="mt-16 space-y-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
            Technical Proof
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-950">
            Process &amp; Performance Artifacts
          </h2>
        </div>
        <div className="space-y-6">
          {project.artifacts.map((artifact) => (
            <ProcessArtifact key={artifact.title} artifact={artifact} />
          ))}
        </div>
      </section>

      {/* Architectural Gallery */}
      <section className="mt-16">
        <h2 className="text-2xl font-semibold text-zinc-950">
          Architectural Documentation
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {project.gallery.map((img) => (
            <figure
              key={img.src}
              className="overflow-hidden border border-zinc-200 bg-zinc-50"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="aspect-[16/10] w-full object-cover"
              />
              {img.caption && (
                <figcaption className="border-t border-zinc-200 bg-white px-4 py-3 text-xs text-zinc-600">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>

      {/* Contextual CTA linking to parent Service & Contact */}
      <div className="mt-16">
        <ContextualCTA
          title={`Planning a ${project.typology} Commission?`}
          description="Discuss site feasibility, passive environmental strategy, and full-cycle BIM delivery directly with Dr. Elías Robles Fernández."
          serviceLink={
            parentService
              ? {
                  href: `/services/${parentService.slug}`,
                  label: `Explore ${parentService.shortTitle}`,
                }
              : undefined
          }
          ctaLabel="Request a Proposal"
        />
      </div>
    </article>
  );
}
