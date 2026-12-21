"use client";

import Image from "next/image";
import Link from "next/link";
import { ResearchArticle } from "@/types/studio";
import { useLanguage } from "./LanguageProvider";

export function BilingualResearchList({
  articles,
}: {
  articles: ResearchArticle[];
}) {
  const { lang } = useLanguage();

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {articles.map((article) => {
        const isEs = lang === "es" && Boolean(article.titleEs);
        const title = isEs && article.titleEs ? article.titleEs : article.title;
        const category =
          isEs && article.categoryEs ? article.categoryEs : article.category;
        const excerpt =
          isEs && article.excerptEs ? article.excerptEs : article.excerpt;

        return (
          <article
            key={article.slug}
            className="flex flex-col justify-between border border-zinc-200 bg-white"
          >
            <div>
              {article.coverImage && (
                <Link
                  href={`/research/${article.slug}`}
                  className="block overflow-hidden bg-zinc-100"
                >
                  <Image
                    src={article.coverImage.src}
                    alt={article.coverImage.alt}
                    width={article.coverImage.width}
                    height={article.coverImage.height}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </Link>
              )}
              <div className="p-8 pb-0">
                <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-zinc-600 uppercase">
                  <span>{category}</span>
                  <span>
                    {isEs
                      ? article.readTime.replace(/min read/i, "min de lectura")
                      : article.readTime}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-semibold text-zinc-950">
                  <Link
                    href={`/research/${article.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                  {excerpt}
                </p>
              </div>
            </div>
            <div className="mt-6 border-t border-zinc-100 px-8 py-4">
              <Link
                href={`/research/${article.slug}`}
                className="text-xs font-semibold tracking-wider text-zinc-950 uppercase underline underline-offset-4 hover:text-zinc-600"
              >
                {lang === "es"
                  ? "Leer Artículo Técnico →"
                  : "Read Technical Brief →"}
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
