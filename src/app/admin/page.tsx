"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type UploadedImg = { src: string; width: number; height: number };

type AdminProjectSummary = {
  slug: string;
  name: string;
  typology: string;
  serviceSlug: string;
  region: string;
  location: string;
  year: string;
  area: string;
  status: string;
  clientSector: string;
  certifications: string[];
  summary: string;
  narrative: {
    challenge: string;
    constraints: string;
    strategy: string;
    outcomes: string;
  };
  imageCount: number;
  heroImageSrc: string;
  images: UploadedImg[];
};

type BlogSummary = {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  coverImage?: { src: string; width: number; height: number; alt: string };
  keyTakeaways: string[];
  sections: { heading: string; body: string[] }[];
};

type LinkedInPost = {
  id: string;
  title: string;
  summary: string;
  url: string;
  publishedAt: string;
  tags: string[];
  imageSrc?: string;
};

type ParsedBlog = {
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  takeaways: string[];
  sections: { heading: string; body: string[] }[];
};

function cleanMdInline(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`~]+/g, "")
    .trim();
}

function parseMarkdownBlog(raw: string, filename: string): ParsedBlog {
  let content = raw.replace(/\r\n/g, "\n").trim();
  let fmTitle = "";
  let fmCategory = "";
  let fmReadTime = "";
  let fmExcerpt = "";

  if (content.startsWith("---\n")) {
    const endIdx = content.indexOf("\n---\n", 4);
    if (endIdx > 0) {
      const fm = content.slice(4, endIdx);
      content = content.slice(endIdx + 5).trim();
      for (const line of fm.split("\n")) {
        const m = line.match(/^([a-zA-Z0-9_]+)\s*:\s*(.+)$/);
        if (!m) continue;
        const k = m[1].toLowerCase();
        const v = m[2].replace(/^["']|["']$/g, "").trim();
        if (k === "title") fmTitle = v;
        if (k === "category") fmCategory = v;
        if (k === "readtime" || k === "read_time") fmReadTime = v;
        if (k === "excerpt" || k === "description") fmExcerpt = v;
      }
    }
  }

  const lines = content.split("\n");
  let title = fmTitle;
  const sections: { heading: string; body: string[] }[] = [];
  const takeaways: string[] = [];
  let currentHeading = "Technical Overview";
  let paragraphBuf: string[] = [];
  let inTakeaways = false;

  const flushParagraph = () => {
    if (paragraphBuf.length > 0) {
      const joined = cleanMdInline(paragraphBuf.join(" "));
      if (joined) {
        let sec = sections.find((s) => s.heading === currentHeading);
        if (!sec) {
          sec = { heading: currentHeading, body: [] };
          sections.push(sec);
        }
        sec.body.push(joined);
      }
      paragraphBuf = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith("# ") && !title) {
      title = cleanMdInline(line.slice(2));
      continue;
    }
    if (line.startsWith("## ") || line.startsWith("### ")) {
      flushParagraph();
      const headingText = cleanMdInline(line.replace(/^#{2,3}\s+/, ""));
      inTakeaways = /takeaway|puntos\s+clave|resumen/i.test(headingText);
      if (!inTakeaways) {
        currentHeading = headingText;
      }
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      flushParagraph();
      const bullet = cleanMdInline(line.replace(/^[-*]\s+/, ""));
      if (bullet) {
        if (inTakeaways || takeaways.length < 3) {
          takeaways.push(bullet);
        } else {
          let sec = sections.find((s) => s.heading === currentHeading);
          if (!sec) {
            sec = { heading: currentHeading, body: [] };
            sections.push(sec);
          }
          sec.body.push(`• ${bullet}`);
        }
      }
      continue;
    }
    if (!line) {
      flushParagraph();
    } else {
      paragraphBuf.push(line);
    }
  }
  flushParagraph();

  if (!title) {
    title = filename.replace(/\.md$/i, "").replace(/[-_]+/g, " ").trim() || "Untitled Article";
  }

  const wordCount = content.split(/\s+/).filter(Boolean).length;
  const readTime = fmReadTime || `${Math.max(2, Math.round(wordCount / 200))} min read`;
  const firstPara = sections[0]?.body[0] || title;
  const excerpt = fmExcerpt || (firstPara.length > 200 ? `${firstPara.slice(0, 197)}...` : firstPara);

  return {
    title,
    category: fmCategory || "Regenerative Architecture",
    readTime,
    excerpt,
    takeaways: takeaways.slice(0, 5),
    sections: sections.length > 0 ? sections : [{ heading: "Overview", body: [excerpt] }],
  };
}

export default function AdminDashboardPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [code, setCode] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<"projects" | "blogs" | "linkedin" | "social">("projects");
  const [statusMsg, setStatusMsg] = useState("");

  // CMS State
  const [projects, setProjects] = useState<AdminProjectSummary[]>([]);
  const [allTags, setAllTags] = useState<string[]>([]);
  const [blogs, setBlogs] = useState<BlogSummary[]>([]);
  const [linkedinPosts, setLinkedinPosts] = useState<LinkedInPost[]>([]);
  const [cmsProjectSlugs, setCmsProjectSlugs] = useState<string[]>([]);
  const [cmsBlogSlugs, setCmsBlogSlugs] = useState<string[]>([]);

  // Project Form State (New or Existing)
  const [editSlug, setEditSlug] = useState<string>("__new__");
  const [pName, setPName] = useState("");
  const [pTypology, setPTypology] = useState("Regenerative Architecture");
  const [pRegion, setPRegion] = useState("Americas");
  const [pLocation, setPLocation] = useState("");
  const [pYear, setPYear] = useState("2026");
  const [pArea, setPArea] = useState("");
  const [pStatus, setPStatus] = useState("Built");
  const [pClientSector, setPClientSector] = useState("");
  const [pServiceSlug, setPServiceSlug] = useState("sustainable-architecture-bim");
  const [pSummary, setPSummary] = useState("");
  const [pChallenge, setPChallenge] = useState("");
  const [pConstraints, setPConstraints] = useState("");
  const [pStrategy, setPStrategy] = useState("");
  const [pOutcomes, setPOutcomes] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [newTagInput, setNewTagInput] = useState("");
  const [existingImages, setExistingImages] = useState<UploadedImg[]>([]);
  const [removedImageSrcs, setRemovedImageSrcs] = useState<string[]>([]);
  const [heroImageSrc, setHeroImageSrc] = useState<string>("");
  const [uploadedImages, setUploadedImages] = useState<UploadedImg[]>([]);
  const [uploading, setUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [projectListSearch, setProjectListSearch] = useState("");
  const [draggedSlug, setDraggedSlug] = useState<string | null>(null);
  const [pPosition, setPPosition] = useState<string>("1");
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);

  // Blog Form & Dropzone State
  const [editBlogSlug, setEditBlogSlug] = useState<string>("__new__");
  const [bTitle, setBTitle] = useState("");
  const [bCategory, setBCategory] = useState("Regenerative Architecture");
  const [bReadTime, setBReadTime] = useState("5 min read");
  const [bPublishedAt, setBPublishedAt] = useState("");
  const [bExcerpt, setBExcerpt] = useState("");
  const [bTakeaways, setBTakeaways] = useState("");
  const [bBody, setBBody] = useState("");
  const [blogPublishingSlug, setBlogPublishingSlug] = useState<string | null>(null);
  const [projectPublishingSlug, setProjectPublishingSlug] = useState<string | null>(null);
  const [blogMdEs, setBlogMdEs] = useState<ParsedBlog | null>(null);
  const [blogMdEsName, setBlogMdEsName] = useState("");
  const [blogMdEn, setBlogMdEn] = useState<ParsedBlog | null>(null);
  const [blogMdEnName, setBlogMdEnName] = useState("");
  const [blogCover, setBlogCover] = useState<UploadedImg | null>(null);
  const [isDraggingMdEs, setIsDraggingMdEs] = useState(false);
  const [isDraggingMdEn, setIsDraggingMdEn] = useState(false);
  const [isDraggingBlogPhoto, setIsDraggingBlogPhoto] = useState(false);
  const [blogPublishing, setBlogPublishing] = useState(false);
  const [lastPublishedBlog, setLastPublishedBlog] = useState<{ slug: string; title: string } | null>(null);

  // Social Links State
  const [socialLinks, setSocialLinks] = useState({
    linkedin: "",
    youtube: "",
    facebook: "",
    instagram: "",
    x: "",
    tiktok: "",
  });

  // LinkedIn Form State
  const [liUrl, setLiUrl] = useState("");
  const [liTitle, setLiTitle] = useState("");
  const [liSummary, setLiSummary] = useState("");
  const [liTags, setLiTags] = useState("Giga-Projects, Regenerative Architecture");
  const [liImage, setLiImage] = useState("");
  const [fetchingOg, setFetchingOg] = useState(false);

  async function loadCmsData() {
    const res = await fetch("/api/admin/cms");
    if (!res.ok) return;
    const data = await res.json();
    setProjects(data.projects || []);
    setAllTags(data.allTags || []);
    setBlogs(data.blogs || []);
    setLinkedinPosts(data.linkedinPosts || []);
    if (data.socialLinks) setSocialLinks(data.socialLinks);
    setCmsProjectSlugs(data.cmsProjectSlugs || []);
    setCmsBlogSlugs(data.cmsBlogSlugs || []);
  }

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => {
        setAuthed(Boolean(d.authenticated));
        if (d.authenticated) loadCmsData();
      })
      .catch(() => setAuthed(false));
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    if (!res.ok) {
      setAuthError("Invalid access code. Please try again.");
      return;
    }
    setAuthed(true);
    setCode("");
    loadCmsData();
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthed(false);
  }

  function selectProjectForEdit(slug: string) {
    setEditSlug(slug);
    setUploadedImages([]);
    setRemovedImageSrcs([]);
    setConfirmDeleteSlug(null);
    setStatusMsg("");
    if (slug === "__new__") {
      setPName("");
      setPPosition("1");
      setPTypology("Regenerative Architecture");
      setPRegion("Americas");
      setPLocation("");
      setPYear("2026");
      setPArea("");
      setPStatus("Built");
      setPClientSector("");
      setPServiceSlug("sustainable-architecture-bim");
      setPSummary("");
      setPChallenge("");
      setPConstraints("");
      setPStrategy("");
      setPOutcomes("");
      setSelectedTags([]);
      setExistingImages([]);
      setHeroImageSrc("");
      return;
    }
    const foundIdx = projects.findIndex((p) => p.slug === slug);
    const found = foundIdx >= 0 ? projects[foundIdx] : undefined;
    if (found) {
      setPName(found.name);
      setPPosition(String(foundIdx + 1));
      setPTypology(found.typology);
      setPRegion(found.region);
      setPLocation(found.location);
      setPYear(found.year);
      setPArea(found.area);
      setPStatus(found.status);
      setPClientSector(found.clientSector || "");
      setPServiceSlug(found.serviceSlug || "sustainable-architecture-bim");
      setPSummary(found.summary);
      setPChallenge(found.narrative?.challenge || "");
      setPConstraints(found.narrative?.constraints || "");
      setPStrategy(found.narrative?.strategy || "");
      setPOutcomes(found.narrative?.outcomes || "");
      setSelectedTags(found.certifications);
      setExistingImages(found.images || []);
      setHeroImageSrc(found.heroImageSrc || "");
    }
  }

  function removePhoto(src: string) {
    setExistingImages((prev) => prev.filter((i) => i.src !== src));
    setUploadedImages((prev) => prev.filter((i) => i.src !== src));
    setRemovedImageSrcs((prev) => [...prev, src]);
    if (heroImageSrc === src) {
      setHeroImageSrc("");
    }
  }

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  function addCustomTag() {
    const clean = newTagInput.trim();
    if (!clean) return;
    if (!allTags.includes(clean)) setAllTags((prev) => [...prev, clean].sort());
    if (!selectedTags.includes(clean)) setSelectedTags((prev) => [...prev, clean]);
    setNewTagInput("");
  }

  async function uploadImageFiles(fileList: FileList | File[]) {
    const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
    if (files.length === 0) return;
    setUploading(true);
    const fd = new FormData();
    files.forEach((f) => fd.append("files", f));
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    setUploading(false);
    if (res.ok) {
      const data = await res.json();
      const added = (data.uploaded || []) as UploadedImg[];
      setUploadedImages((prev) => [...prev, ...added]);
      if (!heroImageSrc && added.length > 0) {
        setHeroImageSrc(added[0].src);
      }
      setStatusMsg(`Uploaded ${added.length} photo(s) ready to save.`);
    }
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      await uploadImageFiles(e.target.files);
      e.target.value = "";
    }
  }

  async function handleDrop(e: React.DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await uploadImageFiles(e.dataTransfer.files);
    }
  }

  async function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("");
    if (editSlug === "__new__") {
      const res = await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_project",
          name: pName,
          typology: pTypology,
          region: pRegion,
          location: pLocation,
          year: pYear,
          area: pArea,
          status: pStatus,
          clientSector: pClientSector,
          serviceSlug: pServiceSlug,
          certifications: selectedTags,
          summary: pSummary,
          challenge: pChallenge,
          constraints: pConstraints,
          strategy: pStrategy,
          outcomes: pOutcomes,
          heroImageSrc,
          images: uploadedImages,
        }),
      });
      if (res.ok) {
        const d = await res.json();
        setStatusMsg(`Created project "${pName}" (/projects/${d.slug}).`);
        selectProjectForEdit("__new__");
        loadCmsData();
      }
    } else {
      const res = await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_project",
          slug: editSlug,
          name: pName,
          typology: pTypology,
          region: pRegion,
          location: pLocation,
          year: pYear,
          area: pArea,
          status: pStatus,
          clientSector: pClientSector,
          serviceSlug: pServiceSlug,
          certifications: selectedTags,
          summary: pSummary,
          challenge: pChallenge,
          constraints: pConstraints,
          strategy: pStrategy,
          outcomes: pOutcomes,
          heroImageSrc,
          addedImages: uploadedImages,
          removedImageSrcs,
        }),
      });
      if (res.ok) {
        const targetPos = Number.parseInt(pPosition, 10);
        const currentIdx = projects.findIndex((p) => p.slug === editSlug);
        if (
          !Number.isNaN(targetPos) &&
          currentIdx >= 0 &&
          targetPos - 1 !== currentIdx
        ) {
          await moveProjectToPosition(editSlug, targetPos);
        } else {
          await loadCmsData();
        }
        setStatusMsg(`Updated project "${pName}" (${editSlug}) — changes are live.`);
        setUploadedImages([]);
        setRemovedImageSrcs([]);
      }
    }
  }

  async function handleMdFile(file: File, target: "es" | "en") {
    const text = await file.text();
    const parsed = parseMarkdownBlog(text, file.name);
    if (target === "es") {
      setBlogMdEs(parsed);
      setBlogMdEsName(file.name);
      setStatusMsg(`Archivo .md en español cargado: "${parsed.title}".`);
    } else {
      setBlogMdEn(parsed);
      setBlogMdEnName(file.name);
      setStatusMsg(`Archivo .md en inglés cargado: "${parsed.title}".`);
    }
  }

  async function handleBlogPhotoFile(file: File) {
    if (!file.type.startsWith("image/")) return;
    setBlogPublishing(true);
    const fd = new FormData();
    fd.append("files", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    setBlogPublishing(false);
    if (res.ok) {
      const data = await res.json();
      const uploaded = (data.uploaded?.[0] || null) as UploadedImg | null;
      if (uploaded) {
        setBlogCover(uploaded);
        setStatusMsg("Fotografía de portada lista. Pulsa Publicar cuando estés listo.");
      }
    }
  }

  async function handlePublishDroppedBlog() {
    if (!blogMdEs && !blogMdEn) return;
    setBlogPublishing(true);
    setStatusMsg("Formateando y publicando blogpost...");
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_blog",
        es: blogMdEs,
        en: blogMdEn,
        coverImage: blogCover
          ? {
              src: blogCover.src,
              width: blogCover.width,
              height: blogCover.height,
              alt: (blogMdEn?.title || blogMdEs?.title || "Blog cover").slice(0, 120),
            }
          : undefined,
      }),
    });
    setBlogPublishing(false);
    if (res.ok) {
      const d = await res.json();
      const displayTitle = blogMdEs?.title || blogMdEn?.title || "Blogpost";
      setLastPublishedBlog({ slug: d.slug, title: displayTitle });
      setStatusMsg(`Publicado: "${displayTitle}" (/research/${d.slug}).`);
      setBlogMdEs(null);
      setBlogMdEsName("");
      setBlogMdEn(null);
      setBlogMdEnName("");
      setBlogCover(null);
      await loadCmsData();
      window.open(`/research/${d.slug}`, "_blank", "noopener,noreferrer");
    }
  }

  function selectBlogForEdit(b: BlogSummary | null) {
    setStatusMsg("");
    if (!b) {
      setEditBlogSlug("__new__");
      setBTitle("");
      setBCategory("Regenerative Architecture");
      setBReadTime("5 min read");
      setBPublishedAt("");
      setBExcerpt("");
      setBTakeaways("");
      setBBody("");
      setBlogCover(null);
      return;
    }
    setEditBlogSlug(b.slug);
    setBTitle(b.title);
    setBCategory(b.category);
    setBReadTime(b.readTime || "5 min read");
    setBPublishedAt(b.publishedAt || "");
    setBExcerpt(b.excerpt || "");
    setBTakeaways((b.keyTakeaways || []).join("\n"));
    const bodyJoined = (b.sections || [])
      .map((sec) => `## ${sec.heading}\n\n${sec.body.join("\n\n")}`)
      .join("\n\n");
    setBBody(bodyJoined);
    setBlogCover(
      b.coverImage
        ? {
            src: b.coverImage.src,
            width: b.coverImage.width,
            height: b.coverImage.height,
          }
        : null
    );
  }

  function handleExportBlogMd(b: BlogSummary) {
    const lines: string[] = [
      `# ${b.title}`,
      ``,
      `**Categoría:** ${b.category} | **Fecha:** ${b.publishedAt} | **Lectura:** ${b.readTime}`,
      ``,
      `> ${b.excerpt}`,
      ``,
    ];
    if (b.keyTakeaways?.length > 0) {
      lines.push(`## Executive Takeaways`);
      b.keyTakeaways.forEach((t) => lines.push(`- ${t}`));
      lines.push(``);
    }
    (b.sections || []).forEach((sec) => {
      lines.push(`## ${sec.heading}`);
      lines.push(``);
      sec.body.forEach((p) => {
        lines.push(p);
        lines.push(``);
      });
    });
    lines.push(`---`);
    lines.push(`Arq. Elías Robles F.`);
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${b.slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleAdminAutoPostProject(
    slug: string,
    platform: "linkedin" | "instagram" | "both"
  ) {
    setProjectPublishingSlug(slug);
    setStatusMsg("");
    try {
      const res = await fetch("/api/social/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "project", slug, platform }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      setProjectPublishingSlug(null);
      if (res.ok && data.ok) {
        setStatusMsg(
          platform === "both"
            ? `Proyecto publicado automáticamente en LinkedIn e Instagram (${slug}).`
            : `Proyecto publicado automáticamente en ${platform} (${slug}).`
        );
      } else {
        setStatusMsg(data.error || "Error al publicar proyecto en redes.");
      }
    } catch {
      setProjectPublishingSlug(null);
      setStatusMsg("Error de red al conectar con Make.com.");
    }
  }

  async function handleAdminAutoPostBlog(
    slug: string,
    platform: "linkedin" | "instagram" | "both"
  ) {
    setBlogPublishingSlug(slug);
    setStatusMsg("");
    try {
      const res = await fetch("/api/social/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, platform, lang: "es" }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      setBlogPublishingSlug(null);
      if (res.ok && data.ok) {
        setStatusMsg(
          platform === "both"
            ? `Publicado automáticamente en LinkedIn e Instagram (${slug}).`
            : `Publicado automáticamente en ${platform} (${slug}).`
        );
      } else {
        setStatusMsg(data.error || "Error al publicar en redes.");
      }
    } catch {
      setBlogPublishingSlug(null);
      setStatusMsg("Error de red al conectar con Make.com.");
    }
  }

  async function handleAdminInstagramManual(b: BlogSummary) {
    const shareUrl = `https://eliasrobles.com/research/${b.slug}`;
    const caption = `${b.title}\n\n${b.excerpt}\n\nLeer completo: ${shareUrl}\n\n— Arq. Elías Robles F.`;
    try {
      await navigator.clipboard.writeText(caption);
      setStatusMsg("Texto y enlace copiados al portapapeles para Instagram.");
    } catch {}
    const igHref = socialLinks.instagram?.startsWith("http")
      ? socialLinks.instagram
      : socialLinks.instagram
        ? `https://${socialLinks.instagram}`
        : "https://www.instagram.com/eliasroblesarch/";
    window.open(igHref, "_blank", "noopener,noreferrer");
  }

  async function handleCreateBlog(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("");
    const parsedFromBody = parseMarkdownBlog(`# ${bTitle}\n\n${bBody}`, `${bTitle}.md`);
    const isEditing = editBlogSlug !== "__new__";
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: isEditing ? "update_blog" : "create_blog",
        ...(isEditing ? { slug: editBlogSlug } : {}),
        title: bTitle,
        category: bCategory,
        readTime: bReadTime,
        ...(bPublishedAt.trim() ? { publishedAt: bPublishedAt.trim() } : {}),
        excerpt: bExcerpt,
        takeaways: bTakeaways.split("\n"),
        sections: parsedFromBody.sections,
        ...(blogCover
          ? {
              coverImage: {
                src: blogCover.src,
                width: blogCover.width,
                height: blogCover.height,
                alt: bTitle.slice(0, 120),
              },
            }
          : {}),
      }),
    });
    if (res.ok) {
      const d = await res.json();
      setLastPublishedBlog({ slug: d.slug, title: bTitle });
      setStatusMsg(
        isEditing
          ? `Blogpost actualizado: "${bTitle}" (/research/${d.slug}).`
          : `Published article "${bTitle}" (/research/${d.slug}).`
      );
      selectBlogForEdit(null);
      await loadCmsData();
    }
  }

  async function handleFetchLinkedInOg() {
    if (!liUrl.trim()) return;
    setFetchingOg(true);
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "fetch_linkedin_og", url: liUrl }),
    });
    setFetchingOg(false);
    if (res.ok) {
      const data = await res.json();
      if (data.title) setLiTitle(data.title);
      if (data.summary) setLiSummary(data.summary);
      if (data.imageSrc) setLiImage(data.imageSrc);
      setStatusMsg(
        data.title
          ? "Fetched LinkedIn preview metadata."
          : "LinkedIn blocked automatic metadata preview—please enter headline & summary manually."
      );
    }
  }

  async function handleAddLinkedIn(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("");
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "add_linkedin",
        url: liUrl,
        title: liTitle,
        summary: liSummary,
        imageSrc: liImage,
        tags: liTags.split(",").map((t) => t.trim()),
      }),
    });
    if (res.ok) {
      setStatusMsg("LinkedIn post added to your live News Feed.");
      setLiUrl("");
      setLiTitle("");
      setLiSummary("");
      setLiImage("");
      loadCmsData();
    }
  }

  async function saveProjectOrder(nextProjects: AdminProjectSummary[]) {
    setProjects(nextProjects);
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "reorder_projects",
        order: nextProjects.map((p) => p.slug),
      }),
    });
    if (res.ok) {
      setStatusMsg("Project display order updated.");
    }
  }

  function moveProject(slug: string, direction: -1 | 1) {
    const idx = projects.findIndex((p) => p.slug === slug);
    const targetIdx = idx + direction;
    if (idx < 0 || targetIdx < 0 || targetIdx >= projects.length) return;
    const next = [...projects];
    const [item] = next.splice(idx, 1);
    next.splice(targetIdx, 0, item);
    saveProjectOrder(next);
  }

  async function moveProjectToPosition(slug: string, positionOneBased: number) {
    const fromIdx = projects.findIndex((p) => p.slug === slug);
    if (fromIdx < 0 || Number.isNaN(positionOneBased)) return;
    const clampedIdx = Math.max(0, Math.min(projects.length - 1, positionOneBased - 1));
    if (fromIdx === clampedIdx) return;
    const next = [...projects];
    const [item] = next.splice(fromIdx, 1);
    next.splice(clampedIdx, 0, item);
    if (editSlug === slug) {
      setPPosition(String(clampedIdx + 1));
    }
    await saveProjectOrder(next);
  }

  function handleProjectDrop(targetSlug: string) {
    if (!draggedSlug || draggedSlug === targetSlug) {
      setDraggedSlug(null);
      return;
    }
    const fromIdx = projects.findIndex((p) => p.slug === draggedSlug);
    const toIdx = projects.findIndex((p) => p.slug === targetSlug);
    setDraggedSlug(null);
    if (fromIdx < 0 || toIdx < 0) return;
    const next = [...projects];
    const [item] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, item);
    saveProjectOrder(next);
  }

  async function handleSaveSocial(e: React.FormEvent) {
    e.preventDefault();
    setStatusMsg("");
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_social",
        socialLinks,
      }),
    });
    if (res.ok) {
      setStatusMsg("Social media links updated across the site footer.");
    }
  }

  async function handleDelete(type: "linkedin" | "blog" | "project", id: string) {
    const res = await fetch("/api/admin/cms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, id }),
    });
    if (res.ok) {
      setConfirmDeleteSlug(null);
      if (type === "project" && editSlug === id) {
        selectProjectForEdit("__new__");
      }
      if (type === "blog" && editBlogSlug === id) {
        selectBlogForEdit(null);
      }
      setStatusMsg("Item deleted permanently.");
      loadCmsData();
    }
  }

  if (authed === null) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center text-sm text-zinc-600">
        Checking session...
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="mx-auto max-w-md px-6 py-24">
        <div className="border border-zinc-200 bg-white p-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
            Studio &amp; Content Portal
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-zinc-950">
            Admin Access
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-zinc-600">
            Enter your access code to manage projects, photos, tags, blog
            articles, and LinkedIn news updates from anywhere.
          </p>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-code"
                className="block text-xs font-semibold tracking-wider text-zinc-950 uppercase"
              >
                Access Code
              </label>
              <input
                id="admin-code"
                type="password"
                inputMode="numeric"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter access code"
                className="mt-2 w-full border border-zinc-300 px-4 py-3 text-sm text-zinc-950 focus:border-zinc-950 focus:outline-none"
                required
              />
            </div>
            {authError && (
              <p className="text-xs font-medium text-red-700">{authError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-zinc-950 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-zinc-800"
            >
              Unlock Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-600 uppercase">
            Self-Service CMS
          </p>
          <h1 className="mt-1 text-3xl font-semibold text-zinc-950">
            Studio Admin Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/projects"
            className="border border-zinc-300 px-4 py-2 text-xs font-semibold tracking-wider text-zinc-800 uppercase hover:border-zinc-950"
          >
            View Live Projects
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="border border-zinc-950 px-4 py-2 text-xs font-semibold tracking-wider text-zinc-950 uppercase hover:bg-zinc-950 hover:text-white"
          >
            Sign Out
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          role="status"
          className="mt-6 border border-zinc-950 bg-zinc-50 px-4 py-3 text-xs font-medium text-zinc-950"
        >
          {statusMsg}
        </div>
      )}

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-zinc-200 pb-4">
        {[
          { id: "projects", label: `Projects & Photos (${projects.length})` },
          { id: "blogs", label: `Research & Blogs (${blogs.length})` },
          { id: "linkedin", label: `LinkedIn News (${linkedinPosts.length})` },
          { id: "social", label: "Social Links (6)" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={
              tab === t.id
                ? "bg-zinc-950 px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase"
                : "border border-zinc-300 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-zinc-700 uppercase hover:border-zinc-950"
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: PROJECTS & PHOTOS */}
      {tab === "projects" && (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <form
            onSubmit={handleSaveProject}
            className="space-y-5 border border-zinc-200 bg-white p-6 lg:col-span-7"
          >
            <div>
              <label
                htmlFor="select-project"
                className="block text-xs font-semibold tracking-wider text-zinc-950 uppercase"
              >
                Create New or Edit Existing Project
              </label>
              <select
                id="select-project"
                value={editSlug}
                onChange={(e) => selectProjectForEdit(e.target.value)}
                className="mt-2 w-full border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-950"
              >
                <option value="__new__">+ Create New Project</option>
                {projects.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    Edit: {p.name} ({p.imageCount} photos)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Project Name *
                </label>
                <input
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Typology
                </label>
                <input
                  type="text"
                  value={pTypology}
                  onChange={(e) => setPTypology(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              {editSlug !== "__new__" && (
                <div>
                  <label
                    htmlFor="project-position"
                    className="block text-xs font-semibold text-zinc-800 uppercase"
                  >
                    Display Position (#1–{projects.length})
                  </label>
                  <input
                    id="project-position"
                    type="number"
                    min={1}
                    max={projects.length}
                    value={pPosition}
                    onChange={(e) => setPPosition(e.target.value)}
                    className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                  />
                </div>
              )}
            </div>

            {editSlug !== "__new__" && (
              <div className="border-t border-zinc-200 pt-4">
                <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                  Publicación Automática en Redes (Solo Portada, Nombre y Ubicación)
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "both")}
                    className="bg-zinc-950 px-3 py-1.5 text-[11px] font-semibold text-white uppercase hover:bg-zinc-800 disabled:opacity-50"
                  >
                    {projectPublishingSlug === editSlug
                      ? "Enviando..."
                      : "Auto-Post LinkedIn + IG →"}
                  </button>
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "linkedin")}
                    className="border border-zinc-300 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                  >
                    Solo LinkedIn
                  </button>
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "instagram")}
                    className="border border-zinc-300 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                  >
                    Solo Instagram
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Region
                </label>
                <select
                  value={pRegion}
                  onChange={(e) => setPRegion(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                >
                  <option value="Middle East">Middle East</option>
                  <option value="Americas">Americas</option>
                  <option value="Europe">Europe</option>
                  <option value="Africa">Africa</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Location
                </label>
                <input
                  type="text"
                  value={pLocation}
                  onChange={(e) => setPLocation(e.target.value)}
                  placeholder="City, Country"
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Year
                </label>
                <input
                  type="text"
                  value={pYear}
                  onChange={(e) => setPYear(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Area
                </label>
                <input
                  type="text"
                  value={pArea}
                  onChange={(e) => setPArea(e.target.value)}
                  placeholder="e.g. 4,500 m²"
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="project-status"
                  className="block text-xs font-semibold text-zinc-800 uppercase"
                >
                  Status
                </label>
                <select
                  id="project-status"
                  value={pStatus}
                  onChange={(e) => setPStatus(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                >
                  <option value="Designed">Designed</option>
                  <option value="Permitted">Permitted</option>
                  <option value="In Process">In Process</option>
                  <option value="Built">Built</option>
                  <option value="Master Plan">Master Plan</option>
                  <option value="Design Concept">Design Concept</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Client / Sector
                </label>
                <input
                  type="text"
                  value={pClientSector}
                  onChange={(e) => setPClientSector(e.target.value)}
                  placeholder="e.g. Hospitality, Institutional, Private"
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Parent Service Pillar
                </label>
                <select
                  value={pServiceSlug}
                  onChange={(e) => setPServiceSlug(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                >
                  <option value="sustainable-architecture-bim">
                    Architecture &amp; BIM Design
                  </option>
                  <option value="giga-project-lean-advisory">
                    Giga-Project Strategy &amp; Lean
                  </option>
                  <option value="esg-sustainability-certification">
                    ESG, LEED, WELL &amp; EDGE
                  </option>
                  <option value="corporate-training-faculty">
                    Corporate Training &amp; Faculty
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-800 uppercase">
                Summary
              </label>
              <textarea
                rows={3}
                value={pSummary}
                onChange={(e) => setPSummary(e.target.value)}
                className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  01. Challenge
                </label>
                <textarea
                  rows={2}
                  value={pChallenge}
                  onChange={(e) => setPChallenge(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  02. Constraints
                </label>
                <textarea
                  rows={2}
                  value={pConstraints}
                  onChange={(e) => setPConstraints(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  03. Strategy
                </label>
                <textarea
                  rows={2}
                  value={pStrategy}
                  onChange={(e) => setPStrategy(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  04. Outcomes
                </label>
                <textarea
                  rows={2}
                  value={pOutcomes}
                  onChange={(e) => setPOutcomes(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            {/* Tags (Existing + Add New) */}
            <div className="border-t border-zinc-200 pt-4">
              <p className="text-xs font-semibold text-zinc-950 uppercase">
                Tags &amp; Certifications (Select Existing or Add New)
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {allTags.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={
                        active
                          ? "border border-zinc-950 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-white"
                          : "border border-zinc-300 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700"
                      }
                    >
                      {active ? "✓ " : "+ "}
                      {tag}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={newTagInput}
                  onChange={(e) => setNewTagInput(e.target.value)}
                  placeholder="New tag (e.g. LEED Platinum, Net-Zero)"
                  className="flex-1 border border-zinc-300 px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={addCustomTag}
                  className="border border-zinc-950 px-4 py-2 text-xs font-semibold uppercase hover:bg-zinc-950 hover:text-white"
                >
                  Add Tag
                </button>
              </div>
            </div>

            {/* Photo Upload Drag-and-Drop Zone & Cover Image Picker */}
            <div className="border-t border-zinc-200 pt-4">
              <span className="block text-xs font-semibold text-zinc-950 uppercase">
                Upload Project Photos (Single or Multiple)
              </span>
              <label
                htmlFor="project-photos"
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={
                  isDragging
                    ? "mt-2 flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-zinc-950 bg-zinc-100 px-6 py-8 text-center transition-colors"
                    : "mt-2 flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-zinc-300 bg-zinc-50 px-6 py-8 text-center transition-colors hover:border-zinc-950 hover:bg-zinc-100"
                }
              >
                <span className="text-sm font-semibold text-zinc-950">
                  {uploading
                    ? "Uploading photos..."
                    : "Drag & drop project photos here, or click to browse"}
                </span>
                <span className="mt-1 text-xs text-zinc-600">
                  Supports single or multiple JPG, PNG, and WebP files
                </span>
                <input
                  id="project-photos"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>
              {uploadedImages.length > 0 && (
                <p className="mt-2 text-xs font-semibold text-zinc-950">
                  {uploadedImages.length} photo(s) staged for save.
                </p>
              )}

              {(existingImages.length > 0 || uploadedImages.length > 0) && (
                <div className="mt-4">
                  <p className="text-xs font-semibold text-zinc-950 uppercase">
                    Select Cover Image (Click to Set as Hero)
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[...existingImages, ...uploadedImages].map((img) => {
                      const isCover = heroImageSrc === img.src;
                      return (
                        <div
                          key={img.src}
                          className={
                            isCover
                              ? "relative overflow-hidden border-2 border-zinc-950 bg-zinc-100"
                              : "relative overflow-hidden border border-zinc-200 bg-zinc-100"
                          }
                        >
                          <button
                            type="button"
                            onClick={() => setHeroImageSrc(img.src)}
                            className="block w-full text-left"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={img.src}
                              alt="Project thumbnail"
                              className="aspect-[16/10] w-full object-cover"
                            />
                            <span
                              className={
                                isCover
                                  ? "block bg-zinc-950 px-2 py-1 text-[10px] font-semibold tracking-wider text-white uppercase"
                                  : "block bg-white px-2 py-1 text-[10px] font-medium text-zinc-700 uppercase hover:bg-zinc-100"
                              }
                            >
                              {isCover ? "✓ Cover Image" : "Set as Cover"}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => removePhoto(img.src)}
                            aria-label="Remove photo"
                            className="absolute top-1 right-1 bg-zinc-950/80 px-1.5 py-0.5 text-[10px] font-semibold text-white hover:bg-red-700"
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {editSlug !== "__new__" && (
              <div className="border-t border-zinc-200 pt-4">
                <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                  Publicación Automática en Redes (Solo Portada, Nombre y Ubicación)
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "both")}
                    className="bg-zinc-950 px-3 py-1.5 text-[11px] font-semibold text-white uppercase hover:bg-zinc-800 disabled:opacity-50"
                  >
                    {projectPublishingSlug === editSlug
                      ? "Enviando..."
                      : "Auto-Post LinkedIn + IG →"}
                  </button>
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "linkedin")}
                    className="border border-zinc-300 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                  >
                    Solo LinkedIn
                  </button>
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "instagram")}
                    className="border border-zinc-300 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                  >
                    Solo Instagram
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-4">
              <button
                type="submit"
                className="bg-zinc-950 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-zinc-800"
              >
                {editSlug === "__new__" ? "Publish New Project" : "Save Project Updates"}
              </button>

              {editSlug !== "__new__" && (
                <div className="flex items-center gap-2">
                  {confirmDeleteSlug === editSlug ? (
                    <>
                      <span className="text-xs font-medium text-red-700">
                        Confirm permanent delete?
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDelete("project", editSlug)}
                        className="bg-red-700 px-4 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-red-800"
                      >
                        Yes, Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteSlug(null)}
                        className="border border-zinc-300 px-3 py-2.5 text-xs font-semibold text-zinc-700 uppercase"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteSlug(editSlug)}
                      className="border border-red-700 px-5 py-2.5 text-xs font-semibold tracking-wider text-red-700 uppercase hover:bg-red-700 hover:text-white"
                    >
                      Delete Project
                    </button>
                  )}
                </div>
              )}
            </div>

            {editSlug !== "__new__" && (
              <div className="border-t border-zinc-200 pt-4">
                <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                  Publicación Automática en Redes (Solo Portada, Nombre y Ubicación)
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "both")}
                    className="bg-zinc-950 px-3 py-1.5 text-[11px] font-semibold text-white uppercase hover:bg-zinc-800 disabled:opacity-50"
                  >
                    {projectPublishingSlug === editSlug
                      ? "Enviando..."
                      : "Auto-Post LinkedIn + IG →"}
                  </button>
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "linkedin")}
                    className="border border-zinc-300 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                  >
                    Solo LinkedIn
                  </button>
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "instagram")}
                    className="border border-zinc-300 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                  >
                    Solo Instagram
                  </button>
                </div>
              </div>
            )}
          </form>

          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-600 uppercase">
                All Projects ({projects.length}) — Click Edit
              </h2>
              <button
                type="button"
                onClick={() => selectProjectForEdit("__new__")}
                className="border border-zinc-950 px-3 py-1 text-[11px] font-semibold uppercase hover:bg-zinc-950 hover:text-white"
              >
                + New
              </button>
            </div>
            <input
              type="search"
              value={projectListSearch}
              onChange={(e) => setProjectListSearch(e.target.value)}
              placeholder="Search any project to edit..."
              className="w-full border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-950 focus:border-zinc-950 focus:outline-none"
            />
            <div className="max-h-[760px] space-y-2 overflow-y-auto pr-1">
              {projects
                .filter((p) => {
                  const q = projectListSearch.trim().toLowerCase();
                  return (
                    !q ||
                    p.name.toLowerCase().includes(q) ||
                    p.location.toLowerCase().includes(q) ||
                    p.status.toLowerCase().includes(q)
                  );
                })
                .map((p) => {
                  const globalIdx = projects.findIndex((item) => item.slug === p.slug);
                  const isEditing = editSlug === p.slug;
                  const isFiltering = projectListSearch.trim().length > 0;
                  const isProjectBusy = projectPublishingSlug === p.slug;
                  return (
                    <div
                      key={p.slug}
                      draggable={!isFiltering}
                      onDragStart={() => setDraggedSlug(p.slug)}
                      onDragOver={(e) => {
                        if (!isFiltering) e.preventDefault();
                      }}
                      onDrop={() => {
                        if (!isFiltering) handleProjectDrop(p.slug);
                      }}
                      className={
                        isEditing
                          ? "space-y-2 border-2 border-zinc-950 bg-zinc-50 p-3"
                          : "space-y-2 border border-zinc-200 bg-white p-3"
                      }
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 flex-1 items-center gap-2.5">
                          <input
                            type="number"
                            min={1}
                            max={projects.length}
                            defaultValue={globalIdx + 1}
                            key={`${p.slug}-${globalIdx}`}
                            aria-label={`Position number for ${p.name}`}
                            title="Type a position number and press Enter"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                const val = Number.parseInt(
                                  (e.target as HTMLInputElement).value,
                                  10
                                );
                                moveProjectToPosition(p.slug, val);
                              }
                            }}
                            onBlur={(e) => {
                              const val = Number.parseInt(e.target.value, 10);
                              if (!Number.isNaN(val) && val !== globalIdx + 1) {
                                moveProjectToPosition(p.slug, val);
                              }
                            }}
                            className="w-12 shrink-0 border border-zinc-300 bg-white px-1.5 py-1 text-center text-xs font-semibold text-zinc-950 focus:border-zinc-950 focus:outline-none"
                          />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-zinc-950">
                              {p.name}
                            </div>
                            <p className="truncate text-xs text-zinc-600">
                              {p.status} · {p.imageCount} photos · {p.location}
                            </p>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => selectProjectForEdit(p.slug)}
                            className="border border-zinc-950 bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-white uppercase hover:bg-zinc-800"
                          >
                            Edit
                          </button>
                          <Link
                            href={`/projects/${p.slug}`}
                            target="_blank"
                            className="border border-zinc-300 px-2 py-1 text-[11px] font-medium text-zinc-700 uppercase hover:border-zinc-950"
                          >
                            View
                          </Link>
                          <div className="ml-1 flex items-center border-l border-zinc-200 pl-1.5">
                            <button
                              type="button"
                              onClick={() => moveProject(p.slug, -1)}
                              disabled={globalIdx === 0 || isFiltering}
                              aria-label={`Move ${p.name} up`}
                              title="Move Up"
                              className="border border-zinc-300 px-1.5 py-0.5 text-xs font-bold text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 disabled:opacity-30"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              onClick={() => moveProject(p.slug, 1)}
                              disabled={globalIdx === projects.length - 1 || isFiltering}
                              aria-label={`Move ${p.name} down`}
                              title="Move Down"
                              className="ml-1 border border-zinc-300 px-1.5 py-0.5 text-xs font-bold text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 disabled:opacity-30"
                            >
                              ↓
                            </button>
                            {!isFiltering && (
                              <span
                                title="Drag to reorder"
                                aria-hidden="true"
                                className="ml-1.5 cursor-grab select-none text-xs font-bold tracking-tighter text-zinc-400"
                              >
                                ⋮⋮
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 border-t border-zinc-100 pt-2">
                        <button
                          type="button"
                          disabled={isProjectBusy}
                          onClick={() => handleAdminAutoPostProject(p.slug, "both")}
                          className="bg-zinc-950 px-2.5 py-1 text-[10px] font-semibold text-white uppercase hover:bg-zinc-800 disabled:opacity-50"
                        >
                          {isProjectBusy ? "Enviando..." : "Auto-Post LinkedIn + IG →"}
                        </button>
                        <button
                          type="button"
                          disabled={isProjectBusy}
                          onClick={() => handleAdminAutoPostProject(p.slug, "linkedin")}
                          className="border border-zinc-300 bg-white px-2 py-1 text-[10px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                        >
                          Solo LinkedIn
                        </button>
                        <button
                          type="button"
                          disabled={isProjectBusy}
                          onClick={() => handleAdminAutoPostProject(p.slug, "instagram")}
                          className="border border-zinc-300 bg-white px-2 py-1 text-[10px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                        >
                          Solo Instagram
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BLOGS / RESEARCH */}
      {tab === "blogs" && (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {/* Dual .md (ES & EN) + Single Cover Photo Dropzones with Manual Publicar Button */}
            <div className="border border-zinc-950 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-zinc-600 uppercase">
                Publicador de Blogs (.md + Portada)
              </p>
              <h2 className="mt-1 text-lg font-semibold text-zinc-950">
                Sube el .md en Español, el .md en Inglés y la Fotografía
              </h2>
              <p className="mt-1 text-xs text-zinc-600">
                Puedes subir ambos archivos .md o solo uno (el otro idioma se genera automáticamente). La fotografía es única para ambos idiomas. Al terminar, pulsa <strong>Publicar</strong>.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {/* Dropzone 1: .md Español */}
                <label
                  htmlFor="blog-md-es-input"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingMdEs(true);
                  }}
                  onDragLeave={() => setIsDraggingMdEs(false)}
                  onDrop={async (e) => {
                    e.preventDefault();
                    setIsDraggingMdEs(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) await handleMdFile(file, "es");
                  }}
                  className={
                    isDraggingMdEs
                      ? "flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-zinc-950 bg-zinc-100 p-5 text-center"
                      : "flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-zinc-300 bg-zinc-50 p-5 text-center hover:border-zinc-950 hover:bg-zinc-100"
                  }
                >
                  <span className="text-xs font-semibold tracking-wider text-zinc-950 uppercase">
                    {blogMdEs ? `✓ ${blogMdEsName}` : "1. .md Español"}
                  </span>
                  <span className="mt-1 text-[11px] text-zinc-600">
                    {blogMdEs ? blogMdEs.title : "Arrastra o selecciona .md (ES)"}
                  </span>
                  <input
                    id="blog-md-es-input"
                    type="file"
                    accept=".md,text/markdown,text/plain"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) await handleMdFile(file, "es");
                      e.target.value = "";
                    }}
                    className="sr-only"
                  />
                </label>

                {/* Dropzone 2: .md Inglés */}
                <label
                  htmlFor="blog-md-en-input"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingMdEn(true);
                  }}
                  onDragLeave={() => setIsDraggingMdEn(false)}
                  onDrop={async (e) => {
                    e.preventDefault();
                    setIsDraggingMdEn(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) await handleMdFile(file, "en");
                  }}
                  className={
                    isDraggingMdEn
                      ? "flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-zinc-950 bg-zinc-100 p-5 text-center"
                      : "flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-zinc-300 bg-zinc-50 p-5 text-center hover:border-zinc-950 hover:bg-zinc-100"
                  }
                >
                  <span className="text-xs font-semibold tracking-wider text-zinc-950 uppercase">
                    {blogMdEn ? `✓ ${blogMdEnName}` : "2. .md Inglés"}
                  </span>
                  <span className="mt-1 text-[11px] text-zinc-600">
                    {blogMdEn ? blogMdEn.title : "Arrastra o selecciona .md (EN)"}
                  </span>
                  <input
                    id="blog-md-en-input"
                    type="file"
                    accept=".md,text/markdown,text/plain"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) await handleMdFile(file, "en");
                      e.target.value = "";
                    }}
                    className="sr-only"
                  />
                </label>

                {/* Dropzone 3: Fotografía única */}
                <label
                  htmlFor="blog-photo-input"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingBlogPhoto(true);
                  }}
                  onDragLeave={() => setIsDraggingBlogPhoto(false)}
                  onDrop={async (e) => {
                    e.preventDefault();
                    setIsDraggingBlogPhoto(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) await handleBlogPhotoFile(file);
                  }}
                  className={
                    isDraggingBlogPhoto
                      ? "flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-zinc-950 bg-zinc-100 p-5 text-center"
                      : "flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-zinc-300 bg-zinc-50 p-5 text-center hover:border-zinc-950 hover:bg-zinc-100"
                  }
                >
                  <span className="text-xs font-semibold tracking-wider text-zinc-950 uppercase">
                    {blogCover ? "✓ Foto Lista" : "3. Fotografía"}
                  </span>
                  <span className="mt-1 text-[11px] text-zinc-600">
                    {blogCover
                      ? "Portada subida (ES / EN)"
                      : "Única imagen (JPG, PNG, WebP)"}
                  </span>
                  <input
                    id="blog-photo-input"
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) await handleBlogPhotoFile(file);
                      e.target.value = "";
                    }}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-4">
                <p className="text-xs text-zinc-600">
                  {blogMdEs || blogMdEn
                    ? "Archivos listos. Pulsa Publicar para crear y abrir el blogpost."
                    : "Carga al menos un archivo .md (ES o EN) para habilitar Publicar."}
                </p>
                <button
                  type="button"
                  onClick={handlePublishDroppedBlog}
                  disabled={blogPublishing || (!blogMdEs && !blogMdEn)}
                  className="bg-zinc-950 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-zinc-800 disabled:opacity-40"
                >
                  {blogPublishing ? "Publicando..." : "Publicar"}
                </button>
              </div>

              {lastPublishedBlog && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border border-zinc-950 bg-zinc-950 p-4 text-white">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-zinc-300 uppercase">
                      Blogpost Published Live
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">
                      {lastPublishedBlog.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/research/${lastPublishedBlog.slug}`}
                      target="_blank"
                      className="border border-zinc-600 px-3 py-2 text-xs font-semibold uppercase hover:border-white"
                    >
                      View Article
                    </Link>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                        `https://eliasrobles.com/research/${lastPublishedBlog.slug}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white px-4 py-2 text-xs font-semibold tracking-wider text-zinc-950 uppercase hover:bg-zinc-200"
                    >
                      Post to LinkedIn →
                    </a>
                  </div>
                </div>
              )}
            </div>

            {editSlug !== "__new__" && (
              <div className="border-t border-zinc-200 pt-4">
                <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                  Publicación Automática en Redes (Solo Portada, Nombre y Ubicación)
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "both")}
                    className="bg-zinc-950 px-3 py-1.5 text-[11px] font-semibold text-white uppercase hover:bg-zinc-800 disabled:opacity-50"
                  >
                    {projectPublishingSlug === editSlug
                      ? "Enviando..."
                      : "Auto-Post LinkedIn + IG →"}
                  </button>
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "linkedin")}
                    className="border border-zinc-300 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                  >
                    Solo LinkedIn
                  </button>
                  <button
                    type="button"
                    disabled={projectPublishingSlug === editSlug}
                    onClick={() => handleAdminAutoPostProject(editSlug, "instagram")}
                    className="border border-zinc-300 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                  >
                    Solo Instagram
                  </button>
                </div>
              </div>
            )}

            {/* Optional Manual Write / Edit Form */}
            <form
              onSubmit={handleCreateBlog}
              className="space-y-4 border border-zinc-200 bg-white p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold tracking-wider text-zinc-950 uppercase">
                  {editBlogSlug === "__new__"
                    ? "Or Write Manually"
                    : `Editing Blogpost: ${bTitle}`}
                </h3>
                {editBlogSlug !== "__new__" && (
                  <button
                    type="button"
                    onClick={() => selectBlogForEdit(null)}
                    className="border border-zinc-300 px-3 py-1 text-[11px] font-semibold uppercase hover:border-zinc-950"
                  >
                    + New Blog
                  </button>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Article Title *
                </label>
                <input
                  type="text"
                  required
                  value={bTitle}
                  onChange={(e) => setBTitle(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-800 uppercase">
                    Category
                  </label>
                  <input
                    type="text"
                    value={bCategory}
                    onChange={(e) => setBCategory(e.target.value)}
                    className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-800 uppercase">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={bReadTime}
                    onChange={(e) => setBReadTime(e.target.value)}
                    className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-800 uppercase">
                    Publication Date
                  </label>
                  <input
                    type="date"
                    value={bPublishedAt}
                    onChange={(e) => setBPublishedAt(e.target.value)}
                    className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Excerpt / Summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={bExcerpt}
                  onChange={(e) => setBExcerpt(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Key Takeaways (one per line)
                </label>
                <textarea
                  rows={3}
                  value={bTakeaways}
                  onChange={(e) => setBTakeaways(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  Article Body (separate paragraphs with blank line) *
                </label>
                <textarea
                  rows={5}
                  required
                  value={bBody}
                  onChange={(e) => setBBody(e.target.value)}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="bg-zinc-950 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-zinc-800"
              >
                {editBlogSlug === "__new__" ? "Publish Article" : "Save Blogpost Updates"}
              </button>
            </form>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-600 uppercase">
              Published Articles ({blogs.length}) — Edit, Export &amp; Post
            </h2>
            {blogs.map((b) => {
              const articleUrl = `https://eliasrobles.com/research/${b.slug}`;
              const shareText = `${b.title} — Arq. Elías Robles F.`;
              const isBusy = blogPublishingSlug === b.slug;
              return (
                <div
                  key={b.slug}
                  className={
                    editBlogSlug === b.slug
                      ? "space-y-3 border-2 border-zinc-950 bg-zinc-50 p-4"
                      : "space-y-3 border border-zinc-200 bg-white p-4"
                  }
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        href={`/research/${b.slug}`}
                        target="_blank"
                        className="block truncate text-sm font-semibold text-zinc-950 underline"
                      >
                        {b.title}
                      </Link>
                      <p className="text-xs text-zinc-600">
                        {b.category} · {b.publishedAt}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => selectBlogForEdit(b)}
                        className="border border-zinc-950 bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-white uppercase hover:bg-zinc-800"
                      >
                        Edit
                      </button>
                      <Link
                        href={`/research/${b.slug}`}
                        target="_blank"
                        className="border border-zinc-300 px-2 py-1 text-[11px] font-medium text-zinc-700 uppercase hover:border-zinc-950"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete("blog", b.slug)}
                        className="px-1 text-[11px] font-semibold text-red-700 hover:underline"
                      >
                        Del
                      </button>
                    </div>
                  </div>

                  {/* Publicación Automática */}
                  <div className="border-t border-zinc-100 pt-2.5">
                    <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                      Publicación Automática
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleAdminAutoPostBlog(b.slug, "both")}
                        className="bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-white uppercase hover:bg-zinc-800 disabled:opacity-50"
                      >
                        {isBusy ? "Enviando..." : "Auto-Post LinkedIn + IG →"}
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleAdminAutoPostBlog(b.slug, "linkedin")}
                        className="border border-zinc-300 bg-white px-2 py-1 text-[11px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                      >
                        Solo LinkedIn
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleAdminAutoPostBlog(b.slug, "instagram")}
                        className="border border-zinc-300 bg-white px-2 py-1 text-[11px] font-medium text-zinc-800 uppercase hover:border-zinc-950 disabled:opacity-50"
                      >
                        Solo Instagram
                      </button>
                    </div>
                  </div>

                  {/* Exportar & Postear en Redes */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleExportBlogMd(b)}
                        className="border border-zinc-300 bg-zinc-50 px-2 py-1 text-[10px] font-semibold text-zinc-800 uppercase hover:border-zinc-950"
                      >
                        Exportar .MD ↓
                      </button>
                      {b.coverImage && (
                        <a
                          href={b.coverImage.src}
                          download={`${b.slug}-cover.jpg`}
                          className="border border-zinc-300 bg-zinc-50 px-2 py-1 text-[10px] font-semibold text-zinc-800 uppercase hover:border-zinc-950"
                        >
                          Foto ↓
                        </a>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                          articleUrl
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-zinc-300 px-2 py-1 text-[10px] font-semibold text-zinc-950 uppercase hover:border-zinc-950"
                      >
                        LinkedIn →
                      </a>
                      <button
                        type="button"
                        onClick={() => handleAdminInstagramManual(b)}
                        className="border border-zinc-300 px-2 py-1 text-[10px] font-semibold text-zinc-950 uppercase hover:border-zinc-950"
                      >
                        Instagram →
                      </button>
                      <a
                        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                          articleUrl
                        )}&text=${encodeURIComponent(shareText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-zinc-300 px-2 py-1 text-[10px] font-semibold text-zinc-950 uppercase hover:border-zinc-950"
                      >
                        X →
                      </a>
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                          articleUrl
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-zinc-300 px-2 py-1 text-[10px] font-semibold text-zinc-950 uppercase hover:border-zinc-950"
                      >
                        Facebook →
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: LINKEDIN NEWS */}
      {tab === "linkedin" && (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <form
            onSubmit={handleAddLinkedIn}
            className="space-y-4 border border-zinc-200 bg-white p-6 lg:col-span-7"
          >
            <h2 className="text-lg font-semibold text-zinc-950">
              Load News From Any LinkedIn Post
            </h2>
            <div>
              <label className="block text-xs font-semibold text-zinc-800 uppercase">
                LinkedIn Post URL *
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  type="url"
                  required
                  value={liUrl}
                  onChange={(e) => setLiUrl(e.target.value)}
                  placeholder="https://www.linkedin.com/posts/..."
                  className="flex-1 border border-zinc-300 px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={handleFetchLinkedInOg}
                  disabled={fetchingOg}
                  className="border border-zinc-950 px-4 py-2 text-xs font-semibold uppercase hover:bg-zinc-950 hover:text-white"
                >
                  {fetchingOg ? "Fetching..." : "Auto-Fetch"}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-800 uppercase">
                Post Headline *
              </label>
              <input
                type="text"
                required
                value={liTitle}
                onChange={(e) => setLiTitle(e.target.value)}
                className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-800 uppercase">
                Post Summary / Commentary *
              </label>
              <textarea
                rows={4}
                required
                value={liSummary}
                onChange={(e) => setLiSummary(e.target.value)}
                className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-800 uppercase">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={liTags}
                onChange={(e) => setLiTags(e.target.value)}
                className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="bg-zinc-950 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-zinc-800"
            >
              Add LinkedIn Post to Site
            </button>
          </form>

          <div className="space-y-3 lg:col-span-5">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-600 uppercase">
              Active LinkedIn News ({linkedinPosts.length})
            </h2>
            {linkedinPosts.map((post) => (
              <div
                key={post.id}
                className="border border-zinc-200 bg-white p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-zinc-950">
                    {post.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleDelete("linkedin", post.id)}
                    className="shrink-0 text-xs font-semibold text-red-700 hover:underline"
                  >
                    Remove
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-zinc-600">{post.summary}</p>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-semibold text-zinc-950 underline"
                >
                  Open on LinkedIn →
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SOCIAL LINKS */}
      {tab === "social" && (
        <div className="mt-8 max-w-2xl">
          <form
            onSubmit={handleSaveSocial}
            className="space-y-4 border border-zinc-200 bg-white p-6"
          >
            <h2 className="text-lg font-semibold text-zinc-950">
              Social Media Profiles (Footer)
            </h2>
            <p className="text-xs text-zinc-600">
              Update the destination URLs for LinkedIn, YouTube, Facebook,
              Instagram, X, and TikTok displayed in the centered footer bar.
            </p>
            {(
              [
                { key: "linkedin", label: "LinkedIn URL" },
                { key: "youtube", label: "YouTube URL" },
                { key: "facebook", label: "Facebook URL" },
                { key: "instagram", label: "Instagram URL" },
                { key: "x", label: "X (Twitter) URL" },
                { key: "tiktok", label: "TikTok URL" },
              ] as const
            ).map((item) => (
              <div key={item.key}>
                <label className="block text-xs font-semibold text-zinc-800 uppercase">
                  {item.label}
                </label>
                <input
                  type="url"
                  value={socialLinks[item.key]}
                  onChange={(e) =>
                    setSocialLinks((prev) => ({
                      ...prev,
                      [item.key]: e.target.value,
                    }))
                  }
                  placeholder={`https://...`}
                  className="mt-1.5 w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
            ))}
            <button
              type="submit"
              className="bg-zinc-950 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-zinc-800"
            >
              Save Social Links
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
