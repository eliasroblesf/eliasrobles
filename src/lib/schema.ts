import { Project, ResearchArticle, Service } from "@/types/studio";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://eliasrobles.com";

export function buildArchitectureFirmSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ArchitectureFirm",
    name: "ER Sustainable Architecture — Dr. Elías Robles Fernández",
    alternateName: "Elias Robles Sustainable Architecture",
    url: SITE_URL,
    logo: `${SITE_URL}/images/brand/er-logo-metal.png`,
    image: `${SITE_URL}/images/projects/ande-headquarters/auditorium-hero.jpg`,
    email: "ELIAS@ELIASROBLES.COM",
    telephone: "+966 56 8613551",
    description:
      "International sustainable architecture studio, giga-project strategic advisory, and corporate executive faculty operating across the Middle East, Americas, Europe, and Africa.",
    founder: {
      "@type": "Person",
      name: "Dr. Elías Robles Fernández",
    },
    address: [
      {
        "@type": "PostalAddress",
        addressLocality: "Riyadh",
        addressCountry: "SA",
      },
      {
        "@type": "PostalAddress",
        addressLocality: "San José",
        addressCountry: "CR",
      },
    ],
    areaServed: ["Middle East", "Americas", "Europe", "Africa"],
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildImageObjectSchema(project: Project) {
  const images = [project.heroImage, ...project.gallery];
  return images.map((img) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: `${SITE_URL}${img.src}`,
    url: `${SITE_URL}/projects/${project.slug}`,
    name: `${project.name} — ${project.typology}`,
    caption: img.caption || img.alt,
    creditText: img.credit || "ER Sustainable Architecture",
    width: img.width,
    height: img.height,
  }));
}

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dr. Elías Robles Fernández",
    jobTitle:
      "Principal Architect, Senior International Faculty & Giga-Project Strategist",
    url: `${SITE_URL}/about`,
    email: "ELIAS@ELIASROBLES.COM",
    worksFor: {
      "@type": "Organization",
      name: "ER Sustainable Architecture",
    },
    knowsLanguage: ["English", "Spanish", "Italian"],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "Doctorate in Business Administration (DBA)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: "AIA Licensed Architect (American Institute of Architects)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: "CFIA Licensed Architect (Costa Rica)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "USGBC Faculty & LEED AP BD+C",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "WELL AP & IFC EDGE Auditor",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "IFMA FMP Master Trainer",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "Six Sigma Black Belt (Kennesaw State University)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "Certified in Cybersecurity (ISC2)",
      },
    ],
  };
}

export function buildArticleSchema(article: ResearchArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: "Dr. Elías Robles Fernández",
    },
    publisher: {
      "@type": "Organization",
      name: "ER Sustainable Architecture",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/brand/er-logo-metal.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/research/${article.slug}`,
  };
}

export function buildFaqSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
