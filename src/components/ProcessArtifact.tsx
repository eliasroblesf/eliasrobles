import { ProcessArtifactData } from "@/types/studio";

export function ProcessArtifact({ artifact }: { artifact: ProcessArtifactData }) {
  return (
    <figure className="border border-zinc-200 bg-zinc-50 p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4">
        <span className="text-[11px] font-semibold tracking-[0.18em] text-zinc-600 uppercase">
          Process Artifact · {artifact.type}
        </span>
        <span className="text-xs font-semibold text-zinc-950">
          {artifact.title}
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-zinc-700">
        {artifact.summary}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {artifact.metrics.map((m) => (
          <div key={m.label} className="border border-zinc-200 bg-white p-4">
            <div className="text-[11px] font-medium tracking-wider text-zinc-600 uppercase">
              {m.label}
            </div>
            <div className="mt-1 text-lg font-semibold text-zinc-950">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      <figcaption className="mt-4 text-xs leading-relaxed text-zinc-600">
        {artifact.caption}
      </figcaption>
    </figure>
  );
}
