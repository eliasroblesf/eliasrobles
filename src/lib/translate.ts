export async function translateText(
  text: string,
  targetLang: "en" | "es"
): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed) return "";

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(
      trimmed
    )}`;
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    if (!res.ok) return trimmed;
    const data = (await res.json()) as unknown[];
    const segments = data?.[0];
    if (!Array.isArray(segments)) return trimmed;
    const translated = segments
      .map((seg) => (Array.isArray(seg) ? String(seg[0] || "") : ""))
      .join("");
    return translated.trim() || trimmed;
  } catch {
    return trimmed;
  }
}

export function looksSpanish(text: string): boolean {
  const sample = text.toLowerCase();
  if (/[áéíóúñü¿¡]/.test(sample)) return true;
  const spanishMarkers = [
    " el ",
    " la ",
    " los ",
    " las ",
    " de ",
    " del ",
    " para ",
    " con ",
    " una ",
    " arquitectura ",
    " diseño ",
    " proyecto ",
    " sostenibilidad ",
  ];
  let hits = 0;
  for (const m of spanishMarkers) {
    if (sample.includes(m)) hits++;
  }
  return hits >= 2;
}

export async function buildBilingualBlogContent(input: {
  title: string;
  category: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: { heading: string; body: string[] }[];
}) {
  const combinedSample = `${input.title} ${input.excerpt} ${
    input.sections[0]?.body[0] || ""
  }`;
  const sourceIsEs = looksSpanish(combinedSample);
  const targetLang: "en" | "es" = sourceIsEs ? "en" : "es";

  const [tTitle, tCategory, tExcerpt] = await Promise.all([
    translateText(input.title, targetLang),
    translateText(input.category, targetLang),
    translateText(input.excerpt, targetLang),
  ]);

  const tTakeaways = await Promise.all(
    input.keyTakeaways.map((t) => translateText(t, targetLang))
  );

  const tSections = await Promise.all(
    input.sections.map(async (sec) => ({
      heading: await translateText(sec.heading, targetLang),
      body: await Promise.all(sec.body.map((p) => translateText(p, targetLang))),
    }))
  );

  if (sourceIsEs) {
    return {
      title: tTitle,
      category: tCategory,
      excerpt: tExcerpt,
      keyTakeaways: tTakeaways,
      sections: tSections,
      titleEs: input.title,
      categoryEs: input.category,
      excerptEs: input.excerpt,
      keyTakeawaysEs: input.keyTakeaways,
      sectionsEs: input.sections,
    };
  }

  return {
    title: input.title,
    category: input.category,
    excerpt: input.excerpt,
    keyTakeaways: input.keyTakeaways,
    sections: input.sections,
    titleEs: tTitle,
    categoryEs: tCategory,
    excerptEs: tExcerpt,
    keyTakeawaysEs: tTakeaways,
    sectionsEs: tSections,
  };
}
