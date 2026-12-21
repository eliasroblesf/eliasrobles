import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types/studio";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article className="group flex flex-col border border-zinc-200 bg-white transition-colors hover:border-zinc-950">
      <Link href={`/projects/${project.slug}`} className="block overflow-hidden bg-zinc-100">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            width={project.heroImage.width}
            height={project.heroImage.height}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] text-zinc-600 uppercase">
            <span>{project.region}</span>
            <span>{project.year}</span>
          </div>
          <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-950">
            <Link
              href={`/projects/${project.slug}`}
              className="underline-offset-4 group-hover:underline"
            >
              {project.name}
            </Link>
          </h3>
          <p className="mt-1 text-xs font-medium text-zinc-600">
            {project.typology} · {project.location}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
            {project.summary}
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-100 pt-4">
          {project.certifications.slice(0, 2).map((cert) => (
            <span
              key={cert}
              className="border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
            >
              {cert}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
