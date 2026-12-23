import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getAllProjects,
  getAllResearchArticles,
  getAllTags,
  LinkedInPost,
  readCmsStore,
  writeCmsStore,
} from "@/lib/cms";
import { buildBilingualBlogContent, looksSpanish, translateText } from "@/lib/translate";
import { Project, ProjectImage, Region, ResearchArticle } from "@/types/studio";

function toSlug(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = await readCmsStore();
  const allProjects = await getAllProjects();
  const allTags = await getAllTags();
  const blogs = await getAllResearchArticles();
  return NextResponse.json(
    {
      projects: allProjects.map((p) => ({
        slug: p.slug,
        name: p.name,
        typology: p.typology,
        serviceSlug: p.serviceSlug,
        region: p.region,
        location: p.location,
        year: p.year,
        area: p.area,
        status: p.status,
        clientSector: p.clientSector,
        certifications: p.certifications,
        summary: p.summary,
        narrative: p.narrative,
        imageCount: 1 + p.gallery.length,
        heroImageSrc: p.heroImage.src,
        images: [p.heroImage, ...p.gallery].map((img) => ({
          src: img.src,
          width: img.width,
          height: img.height,
        })),
      })),
      allTags,
      blogs,
      linkedinPosts: store.linkedinPosts,
      socialLinks: store.socialLinks,
      cmsProjectSlugs: store.projects.map((p) => p.slug),
      cmsBlogSlugs: store.blogs.map((b) => b.slug),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const store = await readCmsStore();

  if (body.action === "create_project") {
    const slug = toSlug(body.name || "project-" + Date.now());
    const images = (body.images || []) as ProjectImage[];
    const selectedHero = body.heroImageSrc
      ? images.find((img) => img.src === body.heroImageSrc) || images[0]
      : images[0];
    const hero: ProjectImage = selectedHero || {
      src: "/images/projects/diriyah-stables/1.jpg",
      width: 1600,
      height: 1000,
      alt: `${body.name} — ${body.typology}`,
    };
    const galleryImgs = images.filter((img) => img.src !== hero.src);

    const newProject: Project = {
      slug,
      name: body.name,
      typology: body.typology || "Regenerative Architecture",
      serviceSlug: body.serviceSlug || "sustainable-architecture-bim",
      region: (body.region as Region) || "Americas",
      location: body.location || "San José, Costa Rica",
      year: body.year || new Date().getFullYear().toString(),
      area: body.area || "Custom Commission",
      status: body.status || "Design Concept",
      clientSector: body.clientSector || "Private / Institutional",
      certifications: body.certifications || ["Regenerative Design"],
      summary: body.summary || "",
      heroImage: {
        ...hero,
        alt: `${body.name} — ${body.typology || "Architecture"} in ${body.location || ""}`.slice(0, 120),
        caption: `${body.name} — Primary architectural perspective.`,
      },
      gallery: galleryImgs.map((img, i) => ({
        ...img,
        alt: `${body.name} view ${i + 2}`,
        caption: `${body.name} — Documentation view 0${i + 2}.`,
      })),
      narrative: {
        challenge: body.challenge || body.summary || "Site-specific architectural challenge.",
        constraints: body.constraints || "Climatic, regulatory, and structural site constraints.",
        strategy: body.strategy || "Passive environmental design and BIM coordination.",
        outcomes: body.outcomes || "High-performance regenerative architectural delivery.",
      },
      artifacts: [
        {
          title: "Project Strategy & Performance Matrix",
          type: "Diagram",
          caption: `Fig 01. Architectural & sustainability parameters for ${body.name}.`,
          summary: body.summary || "Integrated passive design and operational strategy.",
          metrics: [
            { label: "Location", value: body.location || "International" },
            { label: "Area", value: body.area || "Custom" },
            { label: "Status", value: body.status || "Built" },
          ],
        },
      ],
    };

    store.projects.unshift(newProject);
    await writeCmsStore(store);
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);
    return NextResponse.json({ ok: true, slug });
  }

  if (body.action === "update_project") {
    const slug = body.slug as string;
    const addedImages = (body.addedImages || []) as ProjectImage[];
    const removedSet = new Set((body.removedImageSrcs || []) as string[]);
    const cmsIdx = store.projects.findIndex((p) => p.slug === slug);

    if (cmsIdx >= 0) {
      const target = store.projects[cmsIdx];
      const allImgs = [
        target.heroImage,
        ...target.gallery,
        ...addedImages.map((img, i) => ({
          ...img,
          alt: `${target.name} additional view ${i + 1}`,
        })),
      ].filter((img) => !removedSet.has(img.src));
      const chosenHero = body.heroImageSrc
        ? allImgs.find((img) => img.src === body.heroImageSrc) || allImgs[0] || target.heroImage
        : allImgs[0] || target.heroImage;
      const remaining = allImgs.filter((img) => img.src !== chosenHero.src);

      store.projects[cmsIdx] = {
        ...target,
        name: body.name || target.name,
        typology: body.typology || target.typology,
        serviceSlug: body.serviceSlug || target.serviceSlug,
        region: (body.region as Region) || target.region,
        location: body.location || target.location,
        year: body.year || target.year,
        area: body.area || target.area,
        status: body.status || target.status,
        clientSector: body.clientSector || target.clientSector,
        certifications: body.certifications || target.certifications,
        summary: body.summary || target.summary,
        narrative: {
          challenge: body.challenge || target.narrative.challenge,
          constraints: body.constraints || target.narrative.constraints,
          strategy: body.strategy || target.narrative.strategy,
          outcomes: body.outcomes || target.narrative.outcomes,
        },
        heroImage: chosenHero,
        gallery: remaining,
      };
    } else {
      const prev = store.projectOverrides[slug] || {};
      const mergedRemoved = Array.from(
        new Set([...(prev.removedImageSrcs || []), ...Array.from(removedSet)])
      );
      store.projectOverrides[slug] = {
        ...prev,
        name: body.name || prev.name,
        typology: body.typology || prev.typology,
        serviceSlug: body.serviceSlug || prev.serviceSlug,
        region: (body.region as Region) || prev.region,
        location: body.location || prev.location,
        year: body.year || prev.year,
        area: body.area || prev.area,
        status: body.status || prev.status,
        clientSector: body.clientSector || prev.clientSector,
        certifications: body.certifications || prev.certifications,
        summary: body.summary || prev.summary,
        narrative: {
          challenge: body.challenge || prev.narrative?.challenge,
          constraints: body.constraints || prev.narrative?.constraints,
          strategy: body.strategy || prev.narrative?.strategy,
          outcomes: body.outcomes || prev.narrative?.outcomes,
        },
        heroImageSrc: body.heroImageSrc || prev.heroImageSrc,
        removedImageSrcs: mergedRemoved,
        addedImages: [
          ...(prev.addedImages || []).filter((img) => !removedSet.has(img.src)),
          ...addedImages.map((img, i) => ({
            ...img,
            alt: `${body.name || slug} uploaded view ${i + 1}`,
          })),
        ],
      };
    }

    await writeCmsStore(store);
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);
    return NextResponse.json({ ok: true, slug });
  }

  if (body.action === "reorder_projects") {
    const order = (body.order || []) as string[];
    store.projectOrder = order;
    await writeCmsStore(store);
    revalidatePath("/");
    revalidatePath("/projects");
    return NextResponse.json({ ok: true });
  }

  if (body.action === "update_social") {
    store.socialLinks = {
      linkedin: (body.socialLinks?.linkedin || "").trim(),
      youtube: (body.socialLinks?.youtube || "").trim(),
      facebook: (body.socialLinks?.facebook || "").trim(),
      instagram: (body.socialLinks?.instagram || "").trim(),
      x: (body.socialLinks?.x || "").trim(),
      tiktok: (body.socialLinks?.tiktok || "").trim(),
    };
    await writeCmsStore(store);
    revalidatePath("/");
    return NextResponse.json({ ok: true, socialLinks: store.socialLinks });
  }

  if (body.action === "create_blog") {
    let articleData: {
      title: string;
      category: string;
      excerpt: string;
      keyTakeaways: string[];
      sections: { heading: string; body: string[] }[];
      titleEs: string;
      categoryEs: string;
      excerptEs: string;
      keyTakeawaysEs: string[];
      sectionsEs: { heading: string; body: string[] }[];
    };

    if (body.en && body.es) {
      // Both English and Spanish .md files were provided directly
      articleData = {
        title: body.en.title,
        category: body.en.category || "Regenerative Architecture",
        excerpt: body.en.excerpt || "",
        keyTakeaways: body.en.takeaways || [],
        sections: body.en.sections || [],
        titleEs: body.es.title,
        categoryEs: body.es.category || "Arquitectura Regenerativa",
        excerptEs: body.es.excerpt || "",
        keyTakeawaysEs: body.es.takeaways || [],
        sectionsEs: body.es.sections || [],
      };
    } else {
      const source = body.en || body.es || body;
      const rawSections =
        Array.isArray(source.sections) && source.sections.length > 0
          ? source.sections
          : [
              {
                heading: source.sectionHeading || "Technical Overview",
                body: (source.bodyText || "")
                  .split(/\n\n+/)
                  .map((p: string) => p.trim())
                  .filter(Boolean),
              },
            ];

      const rawTakeaways = (source.takeaways || [])
        .map((t: string) => t.trim())
        .filter(Boolean);

      articleData = await buildBilingualBlogContent({
        title: source.title || "Untitled Article",
        category: source.category || "Regenerative Architecture",
        excerpt: source.excerpt || "",
        keyTakeaways: rawTakeaways,
        sections: rawSections,
      });
    }

    const slug = toSlug(articleData.title || "article-" + Date.now());

    const article: ResearchArticle = {
      slug,
      title: articleData.title,
      category: articleData.category,
      publishedAt:
        typeof body.publishedAt === "string" && body.publishedAt.trim()
          ? body.publishedAt.trim()
          : new Date().toISOString().slice(0, 10),
      readTime: body.readTime || body.en?.readTime || body.es?.readTime || "5 min read",
      metaDescription: (articleData.excerpt || articleData.title || "").slice(0, 155),
      excerpt: articleData.excerpt,
      coverImage: body.coverImage || undefined,
      keyTakeaways: articleData.keyTakeaways,
      sections: articleData.sections,
      titleEs: articleData.titleEs,
      categoryEs: articleData.categoryEs,
      excerptEs: articleData.excerptEs,
      keyTakeawaysEs: articleData.keyTakeawaysEs,
      sectionsEs: articleData.sectionsEs,
    };

    store.blogs.unshift(article);
    await writeCmsStore(store);
    revalidatePath("/research");
    revalidatePath(`/research/${slug}`);
    return NextResponse.json({ ok: true, slug, article });
  }

  if (body.action === "update_blog") {
    const slug = (body.slug || "").trim();
    const rawSections =
      Array.isArray(body.sections) && body.sections.length > 0
        ? body.sections
        : [
            {
              heading: body.sectionHeading || "Technical Overview",
              body: (body.bodyText || "")
                .split(/\n\n+/)
                .map((p: string) => p.trim())
                .filter(Boolean),
            },
          ];
    const rawTakeaways = (body.takeaways || [])
      .map((t: string) => t.trim())
      .filter(Boolean);

    const bilingual = await buildBilingualBlogContent({
      title: body.title || "Untitled Article",
      category: body.category || "Regenerative Architecture",
      excerpt: body.excerpt || "",
      keyTakeaways: rawTakeaways,
      sections: rawSections,
    });

    const patch: Partial<ResearchArticle> = {
      title: bilingual.title,
      category: bilingual.category,
      readTime: body.readTime || "5 min read",
      ...(typeof body.publishedAt === "string" && body.publishedAt.trim()
        ? { publishedAt: body.publishedAt.trim() }
        : {}),
      metaDescription: (bilingual.excerpt || bilingual.title || "").slice(0, 155),
      excerpt: bilingual.excerpt,
      keyTakeaways: bilingual.keyTakeaways,
      sections: bilingual.sections,
      titleEs: bilingual.titleEs,
      categoryEs: bilingual.categoryEs,
      excerptEs: bilingual.excerptEs,
      keyTakeawaysEs: bilingual.keyTakeawaysEs,
      sectionsEs: bilingual.sectionsEs,
      ...(body.coverImage ? { coverImage: body.coverImage } : {}),
    };

    const idx = store.blogs.findIndex((b) => b.slug === slug);
    if (idx >= 0) {
      store.blogs[idx] = { ...store.blogs[idx], ...patch };
    } else {
      store.blogOverrides[slug] = {
        ...(store.blogOverrides[slug] || {}),
        ...patch,
      };
    }

    await writeCmsStore(store);
    revalidatePath("/research");
    revalidatePath(`/research/${slug}`);
    return NextResponse.json({ ok: true, slug });
  }

  if (body.action === "fetch_linkedin_og") {
    const url = (body.url || "").trim();
    try {
      const resp = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; ER-Bot/1.0)" },
      });
      const html = await resp.text();
      const titleMatch = html.match(
        /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i
      );
      const descMatch = html.match(
        /<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i
      );
      const imgMatch = html.match(
        /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i
      );
      return NextResponse.json({
        title: titleMatch?.[1] || "",
        summary: descMatch?.[1] || "",
        imageSrc: imgMatch?.[1] || "",
      });
    } catch {
      return NextResponse.json({ title: "", summary: "", imageSrc: "" });
    }
  }

  if (body.action === "add_linkedin") {
    const rawTitle = (body.title || "").trim();
    const rawSummary = (body.summary || "").trim();
    const isEs = looksSpanish(`${rawTitle} ${rawSummary}`);
    const [tTitle, tSummary] = await Promise.all([
      translateText(rawTitle, isEs ? "en" : "es"),
      translateText(rawSummary, isEs ? "en" : "es"),
    ]);

    const post: LinkedInPost = {
      id: `li-${Date.now()}`,
      title: isEs ? tTitle : rawTitle,
      summary: isEs ? tSummary : rawSummary,
      titleEs: isEs ? rawTitle : tTitle,
      summaryEs: isEs ? rawSummary : tSummary,
      url: body.url || "https://www.linkedin.com",
      publishedAt: body.publishedAt || new Date().toISOString().slice(0, 10),
      tags: (body.tags || []).filter(Boolean),
      imageSrc: body.imageSrc || undefined,
    };
    store.linkedinPosts.unshift(post);
    await writeCmsStore(store);
    revalidatePath("/");
    revalidatePath("/research");
    return NextResponse.json({ ok: true, id: post.id });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { type, id } = (await req.json()) as { type: string; id: string };
  const store = await readCmsStore();

  if (type === "linkedin") {
    store.linkedinPosts = store.linkedinPosts.filter((p) => p.id !== id);
  } else if (type === "blog") {
    store.blogs = store.blogs.filter((b) => b.slug !== id);
    if (!store.deletedSlugs.includes(id)) {
      store.deletedSlugs.push(id);
    }
    delete store.blogOverrides[id];
  } else if (type === "project") {
    store.projects = store.projects.filter((p) => p.slug !== id);
    if (!store.deletedSlugs.includes(id)) {
      store.deletedSlugs.push(id);
    }
    store.projectOrder = store.projectOrder.filter((s) => s !== id);
    delete store.projectOverrides[id];
  }

  await writeCmsStore(store);
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/research");
  return NextResponse.json({ ok: true });
}
