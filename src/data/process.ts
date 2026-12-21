import { FeeModel, ProcessPhase } from "@/types/studio";

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    phase: "01",
    title: "Feasibility & Programming",
    duration: "2–4 Weeks",
    description:
      "Before drawing a single line, we audit site climate, zoning codes, capital budgets, and ESG/certification targets to establish a bulletproof project brief.",
    deliverables: [
      "Site Climate & Solar Orientation Analysis",
      "Regulatory & Zoning Feasibility Matrix",
      "Space Program & High-Level CAPEX/OPEX Model",
      "LEED / WELL / EDGE Target Scorecard",
    ],
  },
  {
    phase: "02",
    title: "Schematic Design",
    duration: "4–6 Weeks",
    description:
      "We translate the brief into clear architectural massing, passive thermal strategies, and neuroarchitecture-informed spatial circulation.",
    deliverables: [
      "Architectural Concept & Massing Studies",
      "Preliminary Floor Plans, Sections & Elevations",
      "Passive Shading & Daylight Simulation",
      "Initial Structural & MEP System Selection",
    ],
  },
  {
    phase: "03",
    title: "Design Development",
    duration: "4–8 Weeks",
    description:
      "All disciplines converge inside a coordinated BIM LOD 300–350 model—locking in facade assemblies, material specifications, and equipment clearances.",
    deliverables: [
      "Multi-Discipline BIM Coordination Model",
      "Envelope Detailing & Material Palette",
      "Updated Cost Estimate & Value Engineering",
      "Design for Maintainability Audit",
    ],
  },
  {
    phase: "04",
    title: "Permitting & Construction Documents",
    duration: "6–10 Weeks",
    description:
      "We produce rigorous, tender-ready technical drawings, specifications, and Bills of Quantities aligned with AIA, CFIA, or Saudi Building Code (SBC) permitting.",
    deliverables: [
      "Permit-Ready Architectural & Engineering Set",
      "Technical Specifications & CSI Divisions",
      "Detailed Bill of Quantities (BOQ) for Tendering",
      "Authority Submission & RFI Resolution",
    ],
  },
  {
    phase: "05",
    title: "Construction Administration",
    duration: "Project Duration",
    description:
      "We protect design intent and operational quality on site through Lean construction oversight, submittal reviews, and commissioning readiness.",
    deliverables: [
      "Contractor Bid Evaluation & Award Support",
      "Shop Drawing & Material Submittal Reviews",
      "Periodic Site Inspections & Quality Audits",
      "As-Built Verification & Handover Readiness",
    ],
  },
];

export const FEE_MODELS: FeeModel[] = [
  {
    name: "Fixed-Fee Phased Contract",
    bestFor: "Defined-scope residential, commercial, and corporate training engagements",
    structure: "Milestone-based payments tied to Phase 01–04 deliverables",
    details:
      "Ideal when program area and site parameters are clear. Eliminates fee uncertainty and aligns payments with tangible design or curriculum sign-offs.",
  },
  {
    name: "Percentage of Construction Cost",
    bestFor: "Full-cycle architectural delivery from Schematic Design through Construction",
    structure: "Tiered percentage (typically 6%–10% based on complexity and scale)",
    details:
      "Standard institutional benchmark for civic, hospitality, and commercial buildings requiring end-to-end multidisciplinary coordination.",
  },
  {
    name: "Retainer / Advisory Sprint",
    bestFor: "Giga-project PMOs, Lean Six Sigma transformations & executive workshops",
    structure: "Daily, weekly, or monthly executive retainer",
    details:
      "Designed for Tier-1 developers, ministries, and enterprise clients needing embedded strategic advisory, feasibility audits, or multi-cohort training.",
  },
];
