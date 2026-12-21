import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAllProjectBySlug, getAllResearchBySlug, readCmsStore } from "@/lib/cms";
import { SITE_URL } from "@/lib/schema";

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { error: "Admin authentication required (unlock /admin with 021003)." },
      { status: 401 }
    );
  }

  const webhookUrl = process.env.SOCIAL_PUBLISH_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        error:
          "SOCIAL_PUBLISH_WEBHOOK_URL is not configured in Vercel environment variables yet.",
      },
      { status: 428 }
    );
  }

  try {
    const body = (await req.json()) as {
      type?: "blog" | "project";
      slug?: string;
      platform?: "linkedin" | "instagram" | "both";
      lang?: "en" | "es";
    };

    const itemType = body.type === "project" ? "project" : "blog";
    const slug = (body.slug || "").trim();
    const platform = body.platform || "both";
    const lang = body.lang || "es";

    const store = await readCmsStore();

    if (itemType === "project") {
      const project = await getAllProjectBySlug(slug);
      if (!project) {
        return NextResponse.json({ error: "Project not found." }, { status: 404 });
      }

      const projectUrl = `${SITE_URL}/projects/${project.slug}`;
      const rawCover =
        project.heroImage?.src ||
        "/images/projects/ande-headquarters/auditorium-hero.jpg";
      const imageUrl = rawCover.startsWith("http")
        ? rawCover
        : `${SITE_URL}${rawCover}`;
      const location = project.location?.trim();
      const caption = location
        ? `${project.name}\n${location}`
        : project.name;

      const payload = {
        platform,
        type: "project",
        slug: project.slug,
        title: project.name,
        caption,
        url: projectUrl,
        imageUrl,
        socialLinks: store.socialLinks || {},
      };

      const resp = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!resp.ok) {
        return NextResponse.json(
          { error: `Webhook returned HTTP ${resp.status}.` },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        platform,
        url: projectUrl,
        imageUrl,
      });
    }

    const article = await getAllResearchBySlug(slug);
    if (!article) {
      return NextResponse.json({ error: "Article not found." }, { status: 404 });
    }

    const title =
      lang === "es" && article.titleEs ? article.titleEs : article.title;
    const excerpt =
      lang === "es" && article.excerptEs ? article.excerptEs : article.excerpt;
    const articleUrl = `${SITE_URL}/research/${article.slug}`;

    const rawCover =
      article.coverImage?.src ||
      "/images/projects/ande-headquarters/auditorium-hero.jpg";
    const imageUrl = rawCover.startsWith("http")
      ? rawCover
      : `${SITE_URL}${rawCover}`;

    const caption = `${title}\n\n${excerpt}\n\n${
      lang === "es" ? "Leer artículo completo:" : "Read full brief:"
    } ${articleUrl}\n\n— Arq. Elías Robles F.`;

    const payload = {
      platform,
      slug: article.slug,
      title,
      excerpt,
      caption,
      url: articleUrl,
      imageUrl,
      author: "Arq. Elías Robles F.",
      publishedAt: article.publishedAt,
      socialLinks: store.socialLinks || {},
    };

    const resp = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!resp.ok) {
      return NextResponse.json(
        { error: `Webhook returned HTTP ${resp.status}.` },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      platform,
      url: articleUrl,
      imageUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to trigger automated social publish." },
      { status: 500 }
    );
  }
}
