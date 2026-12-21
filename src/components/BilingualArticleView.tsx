"use client";

import Image from "next/image";
import { ResearchArticle } from "@/types/studio";
import { useLanguage } from "./LanguageProvider";

export function BilingualArticleView({ article }: { article: ResearchArticle }) {
  const { lang, setLang } = useLanguage();
  const hasSpanish = Boolean(article.titleEs && article.sectionsEs?.length);
  const isEs = lang === "es" && hasSpanish;

  const title = isEs && article.titleEs ? article.titleEs : article.title;
  const category = isEs && article.categoryEs ? article.categoryEs : article.category;
  const excerpt = isEs && article.excerptEs ? article.excerptEs : article.excerpt;
  const takeaways =
    isEs && article.keyTakeawaysEs ? article.keyTakeawaysEs : article.keyTakeaways;
  const sections =
    isEs && article.sectionsEs ? article.sectionsEs : article.sections;

  return (
    <div>
      <header className="border-b border-zinc-200 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider text-zinc-600 uppercase">
            <span>{category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>
              {isEs
                ? article.readTime.replace(/min read/i, "min de lectura")
                : article.readTime}
            </span>
          </div>

          {hasSpanish && (
            <div
              role="group"
              aria-label="Article language"
              className="inline-flex items-center border border-zinc-300 bg-white text-[11px] font-semibold tracking-wider uppercase"
            >
              <button
                type="button"
                onClick={() => setLang("es")}
                aria-pressed={lang === "es"}
                className={
                  lang === "es"
                    ? "bg-zinc-950 px-3 py-1 text-white"
                    : "px-3 py-1 text-zinc-600 hover:text-zinc-950"
                }
              >
                Español
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={
                  lang === "en"
                    ? "bg-zinc-950 px-3 py-1 text-white"
                    : "px-3 py-1 text-zinc-600 hover:text-zinc-950"
                }
              >
                English
              </button>
            </div>
          )}
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-700">{excerpt}</p>
      </header>

      {article.coverImage && (
        <figure className="mt-8 overflow-hidden border border-zinc-200 bg-zinc-100">
          <Image
            src={article.coverImage.src}
            alt={article.coverImage.alt}
            width={article.coverImage.width}
            height={article.coverImage.height}
            priority
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 800px"
            className="max-h-[520px] w-full object-cover"
          />
        </figure>
      )}

      {takeaways.length > 0 && (
        <aside className="mt-8 border border-zinc-200 bg-zinc-50 p-6">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-950 uppercase">
            {isEs ? "Puntos Clave" : "Executive Takeaways"}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-700">
            {takeaways.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <div className="mt-10 space-y-10">
        {sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="text-xl font-semibold text-zinc-950">{sec.heading}</h2>
            <div className="mt-3 space-y-4 text-sm leading-relaxed text-zinc-700">
              {sec.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Automatic Author Signature */}
      <div className="mt-12 border-t border-zinc-200 pt-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-zinc-600 uppercase">
          {isEs ? "Autor" : "Author"}
        </p>
        <p className="mt-1 text-base font-semibold text-zinc-950">
          Arq. Elías Robles F.
        </p>
      </div>
    </div>
  );
}
