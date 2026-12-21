import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContextualCTA } from "@/components/ContextualCTA";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjectBySlug } from "@/data/projects";
import { getServiceBySlug, SERVICES } from "@/data/services";
import { buildFaqSchema, SITE_URL } from "@/lib/schema";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: `${SITE_URL}/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = service.featuredProjectSlugs
    .map((s) => getProjectBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
      <JsonLd data={buildFaqSchema(service)} />
      <Breadcrumbs
        items={[
          { name: "Services", path: "/services" },
          { name: service.shortTitle, path: `/services/${service.slug}` },
        ]}
      />

      <header className="border-b border-zinc-200 pb-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
          Specialized Practice
        </p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          {service.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-700">
          {service.overview}
        </p>
      </header>

      <section className="mt-12 grid grid-cols-1 gap-8 border-b border-zinc-200 pb-14 lg:grid-cols-3">
        <div className="border border-zinc-200 p-6">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-950 uppercase">
            Core Scope
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-700">
            {service.scope.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-zinc-200 p-6">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-950 uppercase">
            Permitting &amp; Regulatory
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-700">
            {service.permittingApproach}
          </p>
          <h3 className="mt-6 text-xs font-semibold tracking-[0.18em] text-zinc-950 uppercase">
            Typical Timeline
          </h3>
          <p className="mt-2 text-sm text-zinc-700">
            {service.typicalTimeline}
          </p>
        </div>

        <div className="border border-zinc-200 p-6">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-950 uppercase">
            Key Deliverables
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-700">
            {service.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2">
                <span aria-hidden="true">—</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold text-zinc-950">
            Relevant Commissions
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
            {relatedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      {/* FAQ Section matching FAQPage Schema */}
      <section className="mt-16 border-t border-zinc-200 pt-14">
        <h2 className="text-2xl font-semibold text-zinc-950">
          Frequently Asked Questions
        </h2>
        <div className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">
          {service.faqs.map((faq) => (
            <div key={faq.question} className="py-6">
              <h3 className="text-base font-semibold text-zinc-950">
                {faq.question}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-700">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-16">
        <ContextualCTA
          title={`Engage Us for ${service.shortTitle}`}
          description="Share your site location, objectives, and schedule to receive a tailored scope and fee proposal."
          serviceLink={{ href: "/process", label: "View Process & Fees" }}
        />
      </div>
    </div>
  );
}
