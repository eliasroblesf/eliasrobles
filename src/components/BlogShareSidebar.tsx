"use client";

import { useEffect, useState } from "react";
import { ResearchArticle } from "@/types/studio";
import { useLanguage } from "./LanguageProvider";

type SocialLinks = {
  linkedin: string;
  instagram: string;
  x: string;
  facebook: string;
};

export function BlogShareSidebar({ article }: { article: ResearchArticle }) {
  const { lang } = useLanguage();
  const [igCopied, setIgCopied] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [autoStatus, setAutoStatus] = useState<string>("");
  const [publishing, setPublishing] = useState(false);
  const [social, setSocial] = useState<SocialLinks>({
    linkedin: "https://www.linkedin.com",
    instagram: "https://www.instagram.com/eliasroblesarch/",
    x: "https://x.com",
    facebook: "https://www.facebook.com",
  });

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => setIsAdmin(Boolean(d.authenticated)))
      .catch(() => {});

    fetch("/api/social", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.socialLinks) {
          setSocial((prev) => ({ ...prev, ...d.socialLinks }));
        }
      })
      .catch(() => {});
  }, []);

  const isEs = lang === "es" && Boolean(article.titleEs);
  const activeTitle = isEs && article.titleEs ? article.titleEs : article.title;
  const activeExcerpt =
    isEs && article.excerptEs ? article.excerptEs : article.excerpt;
  const activeTakeaways =
    isEs && article.keyTakeawaysEs
      ? article.keyTakeawaysEs
      : article.keyTakeaways;
  const activeSections =
    isEs && article.sectionsEs ? article.sectionsEs : article.sections;

  const shareUrl = `https://eliasrobles.com/research/${article.slug}`;
  const shareText = `${activeTitle} — Arq. Elías Robles F.`;

  function normalizeHref(raw: string): string {
    if (!raw) return "https://www.instagram.com/";
    return raw.startsWith("http") ? raw : `https://${raw}`;
  }

  function handleExportMarkdown() {
    const lines: string[] = [
      `# ${activeTitle}`,
      ``,
      `**Categoría:** ${
        isEs && article.categoryEs ? article.categoryEs : article.category
      } | **Fecha:** ${article.publishedAt} | **Lectura:** ${article.readTime}`,
      ``,
      `> ${activeExcerpt}`,
      ``,
    ];

    if (activeTakeaways.length > 0) {
      lines.push(`## ${isEs ? "Puntos Clave" : "Executive Takeaways"}`);
      activeTakeaways.forEach((t) => lines.push(`- ${t}`));
      lines.push(``);
    }

    activeSections.forEach((sec) => {
      lines.push(`## ${sec.heading}`);
      lines.push(``);
      sec.body.forEach((p) => {
        lines.push(p);
        lines.push(``);
      });
    });

    lines.push(`---`);
    lines.push(`Arq. Elías Robles F.`);

    const blob = new Blob([lines.join("\n")], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${article.slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleAutoPublish(platform: "linkedin" | "instagram" | "both") {
    setPublishing(true);
    setAutoStatus("");
    try {
      const res = await fetch("/api/social/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: article.slug,
          platform,
          lang: isEs ? "es" : "en",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      setPublishing(false);
      if (res.ok && data.ok) {
        setAutoStatus(
          platform === "both"
            ? "Enviado automáticamente a LinkedIn e Instagram."
            : `Enviado automáticamente a ${platform}.`
        );
      } else {
        setAutoStatus(
          data.error || "Falta configurar SOCIAL_PUBLISH_WEBHOOK_URL en Vercel."
        );
      }
    } catch {
      setPublishing(false);
      setAutoStatus("Error de red al conectar con el webhook.");
    }
  }

  async function handleInstagramShare() {
    const caption = `${activeTitle}\n\n${activeExcerpt}\n\n${
      isEs ? "Leer completo:" : "Read full brief:"
    } ${shareUrl}\n\n— Arq. Elías Robles F.`;
    try {
      await navigator.clipboard.writeText(caption);
      setIgCopied(true);
      setTimeout(() => setIgCopied(false), 5000);
    } catch {
      // Ignore clipboard fallback
    }
    window.open(normalizeHref(social.instagram), "_blank", "noopener,noreferrer");
  }

  return (
    <aside className="space-y-6 lg:sticky lg:top-28">
      {/* Export Controls */}
      <div className="border border-zinc-200 bg-zinc-50 p-5">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-zinc-600 uppercase">
          Exportar
        </p>
        <div className="mt-3 space-y-2">
          <button
            type="button"
            onClick={handleExportMarkdown}
            className="w-full border border-zinc-950 bg-white px-4 py-2.5 text-left text-xs font-semibold tracking-wider text-zinc-950 uppercase transition-colors hover:bg-zinc-950 hover:text-white"
          >
            Exportar .MD ↓
          </button>
          {article.coverImage && (
            <a
              href={article.coverImage.src}
              download={`${article.slug}-cover.jpg`}
              className="block w-full border border-zinc-300 bg-white px-4 py-2.5 text-left text-xs font-semibold tracking-wider text-zinc-800 uppercase transition-colors hover:border-zinc-950"
            >
              Descargar Foto ↓
            </a>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full border border-zinc-300 bg-white px-4 py-2.5 text-left text-xs font-semibold tracking-wider text-zinc-800 uppercase transition-colors hover:border-zinc-950"
          >
            Imprimir / PDF ↗
          </button>
        </div>
      </div>

      {/* Automated Publish Panel (Visible when Admin 021003 is unlocked) */}
      {isAdmin && (
        <div className="border border-zinc-950 bg-zinc-950 p-5 text-white">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-zinc-300 uppercase">
            Publicación Automática (Admin)
          </p>
          <div className="mt-3 space-y-2">
            <button
              type="button"
              disabled={publishing}
              onClick={() => handleAutoPublish("both")}
              className="flex w-full items-center justify-between bg-white px-4 py-2.5 text-xs font-semibold tracking-wider text-zinc-950 uppercase hover:bg-zinc-200 disabled:opacity-50"
            >
              <span>{publishing ? "Enviando..." : "Auto-Post LinkedIn + IG"}</span>
              <span aria-hidden="true">→</span>
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={publishing}
                onClick={() => handleAutoPublish("linkedin")}
                className="border border-zinc-600 px-3 py-2 text-[11px] font-semibold uppercase hover:border-white disabled:opacity-50"
              >
                Solo LinkedIn
              </button>
              <button
                type="button"
                disabled={publishing}
                onClick={() => handleAutoPublish("instagram")}
                className="border border-zinc-600 px-3 py-2 text-[11px] font-semibold uppercase hover:border-white disabled:opacity-50"
              >
                Solo Instagram
              </button>
            </div>
          </div>
          {autoStatus && (
            <p className="mt-3 text-[11px] leading-snug text-zinc-200">
              {autoStatus}
            </p>
          )}
        </div>
      )}

      {/* Standard Share / Post Links */}
      <div className="border border-zinc-200 bg-white p-5">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-zinc-600 uppercase">
          Postear en Redes
        </p>
        <div className="mt-3 space-y-2">
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
              shareUrl
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border border-zinc-950 bg-zinc-950 px-4 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-zinc-800"
          >
            <span>LinkedIn</span>
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={handleInstagramShare}
            className="flex w-full items-center justify-between border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold tracking-wider text-zinc-950 uppercase transition-colors hover:border-zinc-950"
          >
            <span>Instagram</span>
            <span aria-hidden="true">→</span>
          </button>
          {igCopied && (
            <p className="text-[11px] font-medium text-zinc-700">
              Texto y enlace copiados. Se abrió tu perfil de Instagram.
            </p>
          )}

          <a
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
              shareUrl
            )}&text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold tracking-wider text-zinc-950 uppercase transition-colors hover:border-zinc-950"
          >
            <span>X</span>
            <span aria-hidden="true">→</span>
          </a>

          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
              shareUrl
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold tracking-wider text-zinc-950 uppercase transition-colors hover:border-zinc-950"
          >
            <span>Facebook</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
