import { Service } from "@/types/studio";

export const SERVICES: Service[] = [
  {
    slug: "sustainable-architecture-bim",
    title: "Sustainable Architecture & BIM Design",
    shortTitle: "Architecture & BIM",
    tagline:
      "Climate-responsive design from schematic massing to clash-free BIM LOD 350 construction documents.",
    metaDescription:
      "AIA and CFIA licensed architectural design, BIM coordination, and passive bioclimatic engineering across the Middle East and the Americas.",
    overview:
      "We design civic, cultural, educational, commercial, hospitality, and residential buildings that perform effortlessly in extreme climates—from the desert heat of Riyadh to the tropical highlands of Costa Rica. Every commission integrates Building Information Modeling (BIM) and neuroarchitecture from day one.",
    scope: [
      "Feasibility studies, site analysis & architectural programming",
      "Concept, schematic & design development (3D / BIM LOD 300–350)",
      "Bioclimatic & passive thermal envelope optimization",
      "Neuroarchitecture & human-centric spatial ergonomics",
      "Full permitting & construction documentation",
      "Construction administration & Design for Maintainability",
    ],
    permittingApproach:
      "Dual-licensed delivery (AIA USA & CFIA Costa Rica) with deep familiarity in Saudi Building Code (SBC), municipal zoning, and international life-safety standards (IBC, NFPA, OSHA/IOSH).",
    typicalTimeline: "12–28 weeks from Feasibility to Permit-Ready Construction Documents",
    deliverables: [
      "Architectural & Structural BIM Model (Revit / IFC)",
      "Passive Solar & Daylight Simulation Report",
      "Permit-Ready Construction Document Set & BOQ",
      "Technical Specifications & Construction Administration",
    ],
    featuredProjectSlugs: ["diriyah-stables", "saint-mary-school", "casona-la-fortuna"],
    faqs: [
      {
        question: "Do you work internationally outside Costa Rica and Saudi Arabia?",
        answer:
          "Yes. We maintain full international mobility across the Middle East, Americas, Europe, and Africa, having delivered architectural and advisory commissions in 15+ countries including the USA, Norway, France, and Argentina.",
      },
      {
        question: "How does BIM reduce construction cost overruns?",
        answer:
          "By coordinating architectural, structural, and MEP systems in a unified 3D environment (LOD 350) before tendering, we eliminate field clashes, tighten Bills of Quantities (BOQ), and prevent costly change orders.",
      },
      {
        question: "What is Neuroarchitecture and how is it applied?",
        answer:
          "Neuroarchitecture applies clinical neuroscience and cognitive psychology to spatial design—optimizing daylighting, acoustics, biophilic views, and wayfinding to reduce stress and improve occupant focus and productivity.",
      },
    ],
  },
  {
    slug: "giga-project-lean-advisory",
    title: "Giga-Project Strategy & Lean Operations",
    shortTitle: "Giga-Project Advisory",
    tagline:
      "Executive advisory, Lean Six Sigma operational excellence, and project controls for complex capital developments.",
    metaDescription:
      "Strategic advisory for giga-projects, infrastructure, and capital delivery—combining Lean Six Sigma Black Belt, Project Finance, and AI controls.",
    overview:
      "Drawing from direct advisory experience on flagship developments including The Red Sea Project, Qiddiya, ROSHN, and national infrastructure, we help owners, PMOs, and contractors eliminate waste, stabilize schedules, and align capital investment with operational readiness.",
    scope: [
      "Lean Construction & Six Sigma Black Belt process transformation",
      "Capital project controls, scheduling & risk analysis (Monte Carlo)",
      "Investment & finance guidance handbooks and feasibility modeling",
      "Facility Management (IFMA FMP) operational readiness",
      "AI-driven workflow automation & RAG knowledge systems for PMOs",
      "Contract & dispute management advisory (GSA / EPC)",
    ],
    permittingApproach:
      "Governance alignment with Vision 2030 giga-project stage-gates, ISO 9001/22301/45001 management systems, and FIDIC/EPC contract frameworks.",
    typicalTimeline: "4–16 week diagnostic, transformation, or embedded PMO advisory sprints",
    deliverables: [
      "Operational Bottleneck & Value-Stream Diagnostic",
      "Project Development & Finance Guidance Playbook",
      "KPI Governance & AI Workflow Architecture",
      "Executive Risk & Crisis Readiness Framework",
    ],
    featuredProjectSlugs: ["hydroelectric-plant-ea", "collin-street-bakery", "ande-headquarters"],
    faqs: [
      {
        question: "Can you embed directly with our PMO or executive leadership team?",
        answer:
          "Yes. Dr. Robles serves as an embedded strategic advisor on-site in Riyadh, Dubai, or internationally, or via hybrid executive sprints.",
      },
      {
        question: "How do you integrate AI into construction and asset management?",
        answer:
          "We design Retrieval-Augmented Generation (RAG) assistants and automated reporting pipelines over project handbooks, contracts, and maintenance logs so teams retrieve accurate technical answers in seconds.",
      },
    ],
  },
  {
    slug: "esg-sustainability-certification",
    title: "ESG, LEED, WELL & EDGE Sustainability",
    shortTitle: "ESG & Sustainability",
    tagline:
      "Authoritative green building certification, decarbonization roadmaps, and urban sustainability master planning.",
    metaDescription:
      "USGBC Faculty-led LEED AP BD+C, WELL AP, IFC EDGE Auditor, and corporate ESG decarbonization consulting for buildings and portfolios.",
    overview:
      "Led by a designated USGBC Faculty member and former President of the Green Building Council of Costa Rica (2021–2023), we guide developers, banks, and governments from early sustainability target-setting through final LEED, WELL, or EDGE certification and corporate ESG reporting.",
    scope: [
      "LEED (BD+C, O+M, v5), WELL & IFC EDGE certification management",
      "Corporate ESG strategy, materiality & decarbonization roadmaps",
      "Net-Zero & Low-Carbon building feasibility and energy modeling",
      "Sustainable urban master planning & heat-island mitigation",
      "Green finance & sustainable infrastructure project structuring",
    ],
    permittingApproach:
      "Full compliance documentation for USGBC / GBCI, IWBI (WELL), IFC EDGE, and regional frameworks including Mostadam in Saudi Arabia.",
    typicalTimeline: "6–18 weeks for ESG roadmaps; full-cycle support through certification",
    deliverables: [
      "Certification Gap Analysis & Credit Scorecard",
      "Energy & Water Efficiency Financial ROI Model",
      "Decarbonization & Net-Zero Implementation Plan",
      "Audit-Ready Submission Packages",
    ],
    featuredProjectSlugs: ["ande-headquarters", "parque-tomas-guardia", "okeanos-eco-resort"],
    faqs: [
      {
        question: "Which green building certification delivers the best ROI?",
        answer:
          "It depends on asset class and market: EDGE is fast and cost-effective for emerging-market residential and commercial portfolios, LEED BD+C leads institutional and Class-A commercial recognition, and WELL maximizes tenant health and retention.",
      },
      {
        question: "Do you support corporate ESG reporting beyond single buildings?",
        answer:
          "Yes. We build portfolio-wide ESG implementation plans and sustainability reporting frameworks aligned with international standards.",
      },
    ],
  },
  {
    slug: "corporate-training-faculty",
    title: "International Corporate Training & Executive Faculty",
    shortTitle: "Corporate Training",
    tagline:
      "Neuroscience-backed executive workshops and global certification tracks for Tier-1 enterprises and ministries.",
    metaDescription:
      "Master faculty training in IFMA FMP, LEED, Lean Six Sigma, Project Management, HSE, Crisis Simulation, and AI across 70+ corporate programs.",
    overview:
      "Having trained over 1,000 delegates across 70+ specialized programs for ARAMCO, ADNOC, ROSHN, Sipchem, Royal Commission, Saudi Ministries of Defense and Interior, and global energy firms, we deliver high-impact corporate education that shifts organizational mindsets—not just slide decks.",
    scope: [
      "IFMA FMP, SFP & Corporate Real Estate certification tracks",
      "LEED Green Associate, LEED AP BD+C & ESG Practitioner programs",
      "Lean Six Sigma Green & Black Belt intensive bootcamps",
      "Construction Project Management, Project Controls & FIDIC/GSA",
      "Executive Crisis Management Simulations (ECC / CMT) & HSE Leadership",
      "AI Workforce Optimization & Neuroscience-Led Leadership",
    ],
    permittingApproach:
      "Authorized USGBC Faculty and IFMA Master Trainer delivery, with pre/post competency assessments, capstone simulations, and bespoke client syllabi.",
    typicalTimeline: "2-day, 3-day, or 5-day intensive tracks + multi-month graduate bootcamps",
    deliverables: [
      "Custom Curriculum & Client-Specific Case Studies",
      "Pre/Post Competency Assessments & Grading Rubrics",
      "Interactive Multimedia Crisis or Financial Simulations",
      "Post-Training Executive Impact Report",
    ],
    featuredProjectSlugs: ["diriyah-stables", "ande-headquarters", "hydroelectric-plant-ea"],
    faqs: [
      {
        question: "Can courses be tailored to our organization's live projects?",
        answer:
          "Yes. For clients like Qiddiya, ROSHN, OSOOL, and the Ministry of Defense, we build custom handbooks, financial models, and graduation capstones directly around the client's active assets.",
      },
      {
        question: "In which languages are workshops delivered?",
        answer:
          "All executive and technical programs can be delivered fluently in English, Spanish, or Italian, in-person globally or live online.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
