import fs from "fs";
import path from "path";
import { list, put } from "@vercel/blob";
import { Redis } from "@upstash/redis";
import { buildBilingualBlogContent } from "@/lib/translate";
import { PROJECTS } from "@/data/projects";
import { RESEARCH_ARTICLES } from "@/data/research";
import { Project, ProjectImage, ResearchArticle } from "@/types/studio";

export type LinkedInPost = {
  id: string;
  title: string;
  summary: string;
  titleEs?: string;
  summaryEs?: string;
  url: string;
  publishedAt: string;
  tags: string[];
  imageSrc?: string;
};

export type ProjectOverride = {
  name?: string;
  typology?: string;
  serviceSlug?: string;
  region?: Project["region"];
  location?: string;
  year?: string;
  area?: string;
  status?: Project["status"];
  clientSector?: string;
  certifications?: string[];
  summary?: string;
  narrative?: Partial<Project["narrative"]>;
  heroImageSrc?: string;
  addedImages?: ProjectImage[];
  removedImageSrcs?: string[];
};

export type SocialLinks = {
  linkedin: string;
  youtube: string;
  facebook: string;
  instagram: string;
  x: string;
  tiktok: string;
};

export const DEFAULT_SOCIAL_LINKS: SocialLinks = {
  linkedin: "https://www.linkedin.com",
  youtube: "https://www.youtube.com",
  facebook: "https://www.facebook.com",
  instagram: "https://www.instagram.com",
  x: "https://x.com",
  tiktok: "https://www.tiktok.com",
};

export type CmsStore = {
  projects: Project[];
  projectOverrides: Record<string, ProjectOverride>;
  projectOrder: string[];
  deletedSlugs: string[];
  blogs: ResearchArticle[];
  blogOverrides: Record<string, Partial<ResearchArticle>>;
  linkedinPosts: LinkedInPost[];
  socialLinks?: SocialLinks;
};

const STORE_PATH = path.join(process.cwd(), "src", "data", "cms-store.json");
const REDIS_KEY = "er:cms:store";
const BLOB_STORE_PATH = "cms/store.json";

function getRedisClient(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

function normalizeStore(parsed: Partial<CmsStore> | null | undefined): CmsStore {
  return {
    projects: parsed?.projects || [],
    projectOverrides: parsed?.projectOverrides || {},
    projectOrder: parsed?.projectOrder || [],
    deletedSlugs: parsed?.deletedSlugs || [],
    blogs: parsed?.blogs || [],
    blogOverrides: parsed?.blogOverrides || {},
    linkedinPosts: parsed?.linkedinPosts || [],
    socialLinks: {
      ...DEFAULT_SOCIAL_LINKS,
      ...(parsed?.socialLinks || {}),
    },
  };
}

function readLocalStore(): CmsStore {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return normalizeStore(null);
    }
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    return normalizeStore(JSON.parse(raw) as Partial<CmsStore>);
  } catch {
    return normalizeStore(null);
  }
}

export async function readCmsStore(): Promise<CmsStore> {
  const redis = getRedisClient();
  if (redis) {
    try {
      const data = await redis.get<CmsStore>(REDIS_KEY);
      if (data) return normalizeStore(data);
      const initial = readLocalStore();
      await redis.set(REDIS_KEY, initial);
      return initial;
    } catch {
      // Fall through to Blob/local
    }
  }

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const { blobs } = await list({ prefix: BLOB_STORE_PATH, limit: 1 });
      if (blobs.length > 0) {
        const res = await fetch(blobs[0].url, { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as Partial<CmsStore>;
          return normalizeStore(data);
        }
      }
      const initial = readLocalStore();
      await put(BLOB_STORE_PATH, JSON.stringify(initial), {
        access: "public",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json",
      });
      return initial;
    } catch {
      return readLocalStore();
    }
  }

  return readLocalStore();
}

export async function writeCmsStore(store: CmsStore): Promise<void> {
  const redis = getRedisClient();
  if (redis) {
    await redis.set(REDIS_KEY, store);
    return;
  }

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    await put(BLOB_STORE_PATH, JSON.stringify(store), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
    return;
  }

  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
}

export async function getAllProjects(): Promise<Project[]> {
  const store = await readCmsStore();
  const baseWithOverrides = PROJECTS.map((p) => {
    const ov = store.projectOverrides[p.slug];
    if (!ov) return p;
    const removedSet = new Set(ov.removedImageSrcs || []);
    const allImgs = [p.heroImage, ...p.gallery, ...(ov.addedImages || [])].filter(
      (img) => !removedSet.has(img.src)
    );
    const chosenHero = ov.heroImageSrc
      ? allImgs.find((img) => img.src === ov.heroImageSrc) || allImgs[0] || p.heroImage
      : allImgs[0] || p.heroImage;
    const remainingGallery = allImgs.filter((img) => img.src !== chosenHero.src);

    return {
      ...p,
      name: ov.name || p.name,
      typology: ov.typology || p.typology,
      serviceSlug: ov.serviceSlug || p.serviceSlug,
      region: ov.region || p.region,
      location: ov.location || p.location,
      year: ov.year || p.year,
      area: ov.area || p.area,
      status: ov.status || p.status,
      clientSector: ov.clientSector || p.clientSector,
      certifications: ov.certifications || p.certifications,
      summary: ov.summary || p.summary,
      narrative: {
        challenge: ov.narrative?.challenge || p.narrative.challenge,
        constraints: ov.narrative?.constraints || p.narrative.constraints,
        strategy: ov.narrative?.strategy || p.narrative.strategy,
        outcomes: ov.narrative?.outcomes || p.narrative.outcomes,
      },
      heroImage: chosenHero,
      gallery: remainingGallery,
    };
  });

  const deletedSet = new Set(store.deletedSlugs || []);
  const combined = [...store.projects, ...baseWithOverrides].filter(
    (p) => !deletedSet.has(p.slug)
  );
  if (!store.projectOrder || store.projectOrder.length === 0) {
    return combined;
  }
  const orderMap = new Map(store.projectOrder.map((slug, idx) => [slug, idx]));
  return combined.sort((a, b) => {
    const ia = orderMap.has(a.slug) ? orderMap.get(a.slug)! : Number.MAX_SAFE_INTEGER;
    const ib = orderMap.has(b.slug) ? orderMap.get(b.slug)! : Number.MAX_SAFE_INTEGER;
    return ia - ib;
  });
}

export async function getAllProjectBySlug(slug: string): Promise<Project | undefined> {
  const all = await getAllProjects();
  return all.find((p) => p.slug === slug);
}

export async function getAllResearchArticles(): Promise<ResearchArticle[]> {
  const store = await readCmsStore();
  let updated = false;
  const translatedBlogs = await Promise.all(
    store.blogs.map(async (b) => {
      if (b.titleEs && b.sectionsEs && b.sectionsEs.length > 0) {
        return b;
      }
      updated = true;
      const bi = await buildBilingualBlogContent({
        title: b.title,
        category: b.category,
        excerpt: b.excerpt,
        keyTakeaways: b.keyTakeaways || [],
        sections: b.sections || [],
      });
      return {
        ...b,
        ...bi,
      };
    })
  );
  if (updated) {
    store.blogs = translatedBlogs;
    await writeCmsStore(store);
  }
  const deletedSet = new Set(store.deletedSlugs || []);
  const baseWithOverrides = RESEARCH_ARTICLES.map((b) => {
    const ov = store.blogOverrides[b.slug];
    return ov ? { ...b, ...ov } : b;
  });
  return [...translatedBlogs, ...baseWithOverrides].filter(
    (b) => !deletedSet.has(b.slug)
  );
}

export async function getAllResearchBySlug(slug: string): Promise<ResearchArticle | undefined> {
  const all = await getAllResearchArticles();
  return all.find((a) => a.slug === slug);
}

export async function getAllTags(): Promise<string[]> {
  const tags = new Set<string>();
  const all = await getAllProjects();
  for (const p of all) {
    for (const c of p.certifications) {
      tags.add(c);
    }
  }
  return Array.from(tags).sort();
}
