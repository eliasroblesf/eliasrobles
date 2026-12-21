import { Project } from "@/types/studio";
import manifest from "./projects-manifest.json";

type ManifestEntry = {
  folder: string;
  slug: string;
  images: { src: string; width: number; height: number }[];
};

const FEATURED_PROJECTS: Project[] = [
  {
    slug: "diriyah-stables",
    name: "Diriyah Stables",
    typology: "Cultural & Equestrian Architecture",
    serviceSlug: "sustainable-architecture-bim",
    region: "Middle East",
    location: "Diriyah, Riyadh, Saudi Arabia",
    year: "2024",
    area: "4,800 m²",
    status: "Design Concept",
    clientSector: "Cultural Heritage & Hospitality",
    certifications: ["LEED BD+C Target", "Mostadam Aligned"],
    summary:
      "A desert-adapted equestrian pavilion rooted in Najdi materiality, passive thermal massing, and shaded courtyard microclimates.",
    heroImage: {
      src: "/images/projects/diriyah-stables/1.jpg",
      width: 1920,
      height: 1080,
      alt: "Limestone and timber equestrian pavilion framed by date palms in Diriyah desert",
      caption: "Primary arrival colonnade with deep cantilevered limestone roof and shaded equestrian court.",
      credit: "ER Sustainable Architecture",
    },
    gallery: [
      {
        src: "/images/projects/diriyah-stables/2.jpg",
        width: 1920,
        height: 1080,
        alt: "Shaded desert courtyard with timber louvers and equestrian circulation zone",
        caption: "Cross-ventilated stable wing utilizing vertical timber screens to filter low-angle western sun.",
      },
      {
        src: "/images/projects/diriyah-stables/3.jpg",
        width: 1920,
        height: 1080,
        alt: "Panoramic view of low-slung Najdi limestone stables against arid mountain ridge",
        caption: "Horizon-hugging massing calibrated to blend with the surrounding Tuwaiq escarpment.",
      },
      {
        src: "/images/projects/diriyah-stables/4.jpg",
        width: 1920,
        height: 1080,
        alt: "Architectural night lighting study of limestone facade and palm grove",
        caption: "Low-glare warm lighting strategy preserving dark-sky ecology.",
      },
    ],
    narrative: {
      challenge:
        "Designing a high-comfort equestrian and visitor complex capable of withstanding extreme Riyadh summer temperatures while honoring Diriyah's Najdi architectural heritage.",
      constraints:
        "Peak ambient temperatures exceeding 46°C, intense solar radiation, strict heritage visual guidelines, and zero-tolerance for mechanical noise near thoroughbred stables.",
      strategy:
        "Deployed high-thermal-mass desert limestone walls paired with 3.5-meter cantilevered roof overhangs, prevailing-wind stack ventilation, and shaded palm-oasis microclimates.",
      outcomes:
        "Reduced peak cooling loads by an estimated 38% compared to baseline desert pavilions while creating a seamless indoor-outdoor ceremonial arrival sequence.",
    },
    artifacts: [
      {
        title: "Passive Solar & Stack-Ventilation Section",
        type: "Diagram",
        caption: "Fig 01. Thermal mass envelope and high-level clerestory exhaust driving natural airflow through the stable stalls.",
        summary: "Orientation rotated 15° off the solar west axis to shield primary stall bays while capturing prevailing north-northwest breezes.",
        metrics: [
          { label: "Peak Solar Gain Reduction", value: "−42%" },
          { label: "Roof Overhang Depth", value: "3.5 m" },
          { label: "Natural Daylight Autonomy", value: "78%" },
        ],
      },
      {
        title: "Microclimate & Oasis Zoning Matrix",
        type: "Site Plan",
        caption: "Fig 02. Separation of public hospitality, VIP majlis, and equine back-of-house circulation.",
        summary: "Vegetated perimeter buffers lower incoming air temperature by 3–4°C before entering the shaded colonnade.",
        metrics: [
          { label: "Site Coverage", value: "32%" },
          { label: "Shaded Outdoor Area", value: "64%" },
          { label: "Water Reuse Target", value: "100% Greywater" },
        ],
      },
    ],
  },
  {
    slug: "ande-headquarters",
    name: "ANDE National Headquarters",
    typology: "Civic & Institutional Architecture",
    serviceSlug: "esg-sustainability-certification",
    region: "Americas",
    location: "San José, Costa Rica",
    year: "2022",
    area: "6,200 m²",
    status: "Built",
    clientSector: "National Educators Association",
    certifications: ["Net-Zero Energy Ready", "LEED Principles", "RESET"],
    summary:
      "A sculptural institutional headquarters integrating kinetic precast shading, rooftop solar arrays, and micro-wind generation.",
    heroImage: {
      src: "/images/projects/ande-headquarters/1.png",
      width: 1100,
      height: 615,
      alt: "Institutional headquarters with undulating concrete facade and rooftop solar panels",
      caption: "Aerial perspective showing the sculpted precast solar screen, photovoltaic canopy, and dual vertical wind turbines.",
    },
    gallery: [
      {
        src: "/images/projects/ande-headquarters/2.png",
        width: 1100,
        height: 616,
        alt: "East elevation of ANDE headquarters with landscaped civic plaza",
        caption: "Public civic plaza and accessible ramp network linking street level to the main auditorium.",
      },
      {
        src: "/images/projects/ande-headquarters/3.png",
        width: 1100,
        height: 615,
        alt: "Solar photovoltaic roof array integrated over institutional wing",
        caption: "High-efficiency PV canopy doubling as thermal roof shading.",
      },
      {
        src: "/images/projects/ande-headquarters/4.png",
        width: 1100,
        height: 617,
        alt: "Sculptural wave-pattern architectural concrete louvers in daylight",
        caption: "Parametric precast concrete brise-soleil calibrated for tropical sun angles.",
      },
    ],
    narrative: {
      challenge:
        "Creating a flagship national headquarters for Costa Rica's educators association that visibly embodies environmental stewardship and lowers long-term operational costs.",
      constraints:
        "Dense urban site in San José, high seismic zone requirements, tropical torrential rainfall, and strict institutional budget governance.",
      strategy:
        "Combined a structural steel-and-concrete seismic frame with a sculptural undulating precast facade that blocks direct tropical glare while admitting diffused daylight, topped by solar PV and vertical-axis wind turbines.",
      outcomes:
        "Delivered a landmark civic building generating substantial on-site renewable electricity and cutting HVAC demand through passive envelope geometry.",
    },
    artifacts: [
      {
        title: "Renewable Generation & Envelope Integration",
        type: "Sustainability Matrix",
        caption: "Fig 01. Coordination of rooftop PV geometry, wind turbulence zones, and precast facade shading.",
        summary: "BIM clash detection and solar-radiation simulation aligned structural roof pitches with optimal annual PV yield.",
        metrics: [
          { label: "Solar Envelope Shading", value: "68%" },
          { label: "Seismic Zone Rating", value: "Zone III Compliant" },
          { label: "BIM Coordination", value: "LOD 350" },
        ],
      },
    ],
  },
  {
    slug: "saint-mary-school",
    name: "Saint Mary School Athletic & Academic Pavilion",
    typology: "Educational Architecture",
    serviceSlug: "sustainable-architecture-bim",
    region: "Americas",
    location: "San José, Costa Rica",
    year: "2023",
    area: "3,400 m²",
    status: "Built",
    clientSector: "Private Education",
    certifications: ["Neuroarchitecture Informed", "CFIA Certified"],
    summary:
      "A long-span steel and timber educational pavilion designed with neuroarchitecture principles to elevate student focus and natural ventilation.",
    heroImage: {
      src: "/images/projects/saint-mary-school/1.jpg",
      width: 1920,
      height: 1080,
      alt: "Curved white steel canopy and timber-clad school pavilion on green hillside",
      caption: "Main entrance threshold uniting warm timber cladding, exposed yellow steel trusses, and universal ramp access.",
    },
    gallery: [
      {
        src: "/images/projects/saint-mary-school/2.jpg",
        width: 1920,
        height: 1080,
        alt: "Covered multi-sport school court with exposed yellow structural steel trusses",
        caption: "Column-free clear-span roof structure enabling year-round outdoor athletics during rainy seasons.",
      },
      {
        src: "/images/projects/saint-mary-school/3.jpg",
        width: 1920,
        height: 1080,
        alt: "Side elevation showing hillside integration and accessible pedestrian walkways",
        caption: "Stepped hillside grading minimizing earthwork and preserving mature perimeter trees.",
      },
      {
        src: "/images/projects/saint-mary-school/4.jpg",
        width: 1920,
        height: 1080,
        alt: "Interior acoustic ceiling and daylighting clerestory in school pavilion",
        caption: "High-reflectance roof soffit distributing uniform, glare-free natural light.",
      },
    ],
    narrative: {
      challenge:
        "Providing a weather-protected, acoustically controlled, and naturally ventilated athletic and assembly pavilion on a sloped campus site.",
      constraints:
        "Steep natural topography, heavy seasonal tropical rains, tight academic-break construction window, and strict student safety circulation.",
      strategy:
        "Engineered a lightweight arched steel truss system anchored into a central concrete-and-timber service core, allowing continuous cross-breezes and unobstructed sightlines.",
      outcomes:
        "Completed on schedule within the academic cycle with zero mechanical cooling required for the main pavilion volume.",
    },
    artifacts: [
      {
        title: "Long-Span Truss & Hillside Cut-Fill Study",
        type: "Massing Study",
        caption: "Fig 01. Balancing cut-and-fill earthworks while achieving a 28-meter clear structural span.",
        summary: "Prefabricated steel trusses reduced on-site erection time by 35% during the school holiday window.",
        metrics: [
          { label: "Clear Structural Span", value: "28 m" },
          { label: "Mechanical Cooling", value: "0 kWh (100% Passive)" },
          { label: "Schedule Acceleration", value: "−35% Erection Time" },
        ],
      },
    ],
  },
  {
    slug: "hydroelectric-plant-ea",
    name: "EA Hydroelectric Plant",
    typology: "Energy & Civil Infrastructure",
    serviceSlug: "giga-project-lean-advisory",
    region: "Americas",
    location: "Central Valley, Costa Rica",
    year: "2020",
    area: "2,900 m²",
    status: "Built",
    clientSector: "Renewable Energy Infrastructure",
    certifications: ["ISO 45001 Aligned", "CFIA Certified"],
    summary:
      "Industrial powerhouse architecture and turbine hall engineering integrating acoustic containment, crane logistics, and river-basin resilience.",
    heroImage: {
      src: "/images/projects/hydroelectric-plant-ea/1.jpg",
      width: 640,
      height: 480,
      alt: "Reinforced concrete hydroelectric powerhouse structure beside river valley",
      caption: "Turbine powerhouse exterior engineered for flood resilience and heavy-equipment maintenance access.",
    },
    gallery: [
      {
        src: "/images/projects/hydroelectric-plant-ea/2.jpg",
        width: 640,
        height: 480,
        alt: "Hydroelectric intake channel and structural concrete retaining walls",
        caption: "Civil intake and spillway interface.",
      },
      {
        src: "/images/projects/hydroelectric-plant-ea/3.jpg",
        width: 640,
        height: 480,
        alt: "Interior turbine hall with overhead gantry crane clearance",
        caption: "Powerhouse interior bay organized for Lean maintenance workflows.",
      },
      {
        src: "/images/projects/hydroelectric-plant-ea/4.jpg",
        width: 640,
        height: 480,
        alt: "Site grading and substation connection pad at hydroelectric facility",
        caption: "Substation yard and high-voltage corridor.",
      },
    ],
    narrative: {
      challenge:
        "Coordinating complex civil, electromechanical, and architectural disciplines for a run-of-river hydroelectric powerhouse in steep terrain.",
      constraints:
        "High humidity, flood-stage river hydrology, heavy overhead gantry crane loads, and strict occupational safety standards.",
      strategy:
        "Applied Lean Construction sequencing and Design for Maintainability principles so turbine servicing, acoustic isolation, and drainage operate seamlessly.",
      outcomes:
        "Delivered a zero-incident construction phase and a highly maintainable renewable generation facility.",
    },
    artifacts: [
      {
        title: "Design for Maintainability & Crane Envelope",
        type: "Diagram",
        caption: "Fig 01. Equipment extraction corridors and acoustic isolation zones inside the turbine hall.",
        summary: "Clearance envelopes for 25-ton bridge crane operations integrated from schematic phase.",
        metrics: [
          { label: "Safety Record", value: "Zero LTI" },
          { label: "Design Life", value: "50+ Years" },
          { label: "Energy Source", value: "100% Hydro" },
        ],
      },
    ],
  },
  {
    slug: "parque-tomas-guardia",
    name: "Parque Tomás Guardia Master Plan",
    typology: "Urban Master Planning & Civic Landscape",
    serviceSlug: "esg-sustainability-certification",
    region: "Americas",
    location: "Alajuela, Costa Rica",
    year: "2021",
    area: "14,500 m²",
    status: "Master Plan",
    clientSector: "Municipal & Civic Public Realm",
    certifications: ["Universal Accessibility", "Urban Heat Island Mitigation"],
    summary:
      "A civic urban park regeneration transforming impervious plazas into a biodiverse, universally accessible community spine.",
    heroImage: {
      src: "/images/projects/parque-tomas-guardia/1.jpg",
      width: 1100,
      height: 533,
      alt: "Urban civic park master plan with shaded pedestrian walkways and native canopy",
      caption: "Central civic promenade reconnecting historic municipal facades with shaded public seating.",
    },
    gallery: [
      {
        src: "/images/projects/parque-tomas-guardia/2.jpg",
        width: 1100,
        height: 450,
        alt: "Permeable paving and bioswale landscape section in urban park",
        caption: "Stormwater bioswales and permeable paving reducing municipal runoff.",
      },
      {
        src: "/images/projects/parque-tomas-guardia/3.jpg",
        width: 600,
        height: 800,
        alt: "Vertical perspective of shaded pergola and civic amphitheater",
        caption: "Modular shade pavilion for community cultural events.",
      },
      {
        src: "/images/projects/parque-tomas-guardia/4.jpg",
        width: 1100,
        height: 279,
        alt: "Longitudinal urban section of Parque Tomas Guardia streetscape",
        caption: "Longitudinal urban section showing tree canopy continuity.",
      },
    ],
    narrative: {
      challenge:
        "Revitalizing an aging, heat-island-prone municipal park into a safe, active, and climate-resilient civic heart.",
      constraints:
        "Existing mature heritage trees to preserve, heavy pedestrian cross-traffic, and municipal stormwater bottlenecks.",
      strategy:
        "Introduced permeable mineral paving, native shade-tree canopies, CPTED-informed lighting, and tactile universal accessibility paths.",
      outcomes:
        "Increased projected shaded pedestrian comfort by 45% while capturing 100% of 10-year storm events on site.",
    },
    artifacts: [
      {
        title: "Urban Heat Island & Stormwater Master Plan",
        type: "Site Plan",
        caption: "Fig 01. Canopy coverage mapping and permeable infiltration zones across the 1.45-hectare site.",
        summary: "Zero net stormwater discharge into the municipal storm sewer during standard rain events.",
        metrics: [
          { label: "Permeable Surface", value: "72%" },
          { label: "Tree Canopy Target", value: "58%" },
          { label: "ADA / Universal Access", value: "100% Paths" },
        ],
      },
    ],
  },
  {
    slug: "okeanos-eco-resort",
    name: "Okeanos Eco-Resort & Marine Sanctuary",
    typology: "Sustainable Hospitality",
    serviceSlug: "esg-sustainability-certification",
    region: "Americas",
    location: "Guanacaste Coast, Costa Rica",
    year: "2021",
    area: "8,600 m²",
    status: "Design Concept",
    clientSector: "Eco-Tourism & Hospitality",
    certifications: ["EDGE Advanced Target", "WELL Hospitality Aligned"],
    summary:
      "Low-impact coastal hospitality pavilions elevated on minimal-footprint piers to preserve coastal hydrology and marine habitats.",
    heroImage: {
      src: "/images/projects/okeanos-eco-resort/1.jpg",
      width: 640,
      height: 481,
      alt: "Elevated timber eco-resort pavilions overlooking tropical coastline",
      caption: "Coastal arrival terrace framed by sustainably harvested tropical hardwood and deep shade eaves.",
    },
    gallery: [
      {
        src: "/images/projects/okeanos-eco-resort/2.jpg",
        width: 640,
        height: 481,
        alt: "Open-air hospitality lounge with ocean breeze cross-ventilation",
        caption: "Naturally ventilated dining pavilion eliminating daytime air conditioning.",
      },
      {
        src: "/images/projects/okeanos-eco-resort/3.jpg",
        width: 640,
        height: 481,
        alt: "Coastal villa cluster stepped along natural terrain",
        caption: "Clustered villa siting preserving 80% of native coastal flora.",
      },
      {
        src: "/images/projects/okeanos-eco-resort/4.jpg",
        width: 640,
        height: 481,
        alt: "Infinity water edge and timber deck overlooking ocean horizon",
        caption: "Oceanfront wellness deck and rainwater-fed reflecting basin.",
      },
    ],
    narrative: {
      challenge:
        "Developing a luxury coastal hospitality destination without disrupting sensitive marine turtle nesting zones or coastal runoff patterns.",
      constraints:
        "Maritime-terrestrial zone setbacks, salt-air corrosion, dark-sky lighting ordinances, and off-grid water scarcity.",
      strategy:
        "Elevated modular timber-and-steel structures on micropiles, paired with rainwater harvesting, solar thermal water heating, and 2700K shielded lighting.",
      outcomes:
        "Achieved an estimated 44% reduction in operational energy and 52% reduction in potable water demand.",
    },
    artifacts: [
      {
        title: "Coastal Setback & Dark-Sky Ecology Plan",
        type: "Site Plan",
        caption: "Fig 01. Buffer zones protecting coastal flora and nocturnal marine life.",
        summary: "Micropile foundations leave natural coastal drainage channels uninterrupted.",
        metrics: [
          { label: "Natural Flora Preserved", value: "80%" },
          { label: "Water Savings", value: "52%" },
          { label: "Energy Reduction", value: "44%" },
        ],
      },
    ],
  },
  {
    slug: "collin-street-bakery",
    name: "Collin Street Bakery Flagship",
    typology: "Commercial Retail & Hospitality",
    serviceSlug: "sustainable-architecture-bim",
    region: "Americas",
    location: "Corsicana / Waco Corridor, Texas, USA",
    year: "2018",
    area: "1,850 m²",
    status: "Built",
    clientSector: "Commercial Retail & Foodservice",
    certifications: ["AIA Licensed Delivery", "ASHRAE 90.1 Compliant"],
    summary:
      "A high-volume commercial retail and artisanal bakery flagship balancing brand heritage with high-efficiency kitchen MEP and customer flow.",
    heroImage: {
      src: "/images/projects/collin-street-bakery/1.jpg",
      width: 640,
      height: 479,
      alt: "Brick and timber commercial bakery storefront with covered walkway in Texas",
      caption: "Primary retail facade pairing warm masonry with shaded customer arrival colonnade.",
    },
    gallery: [
      {
        src: "/images/projects/collin-street-bakery/2.jpg",
        width: 640,
        height: 482,
        alt: "Interior retail display and warm timber ceiling in commercial bakery",
        caption: "High-bay retail floor engineered for peak seasonal customer throughput.",
      },
      {
        src: "/images/projects/collin-street-bakery/3.jpg",
        width: 640,
        height: 480,
        alt: "Drive-thru and service logistics bay at commercial bakery",
        caption: "Separated commercial delivery and guest parking circulation.",
      },
      {
        src: "/images/projects/collin-street-bakery/4.jpg",
        width: 640,
        height: 479,
        alt: "Exterior signage and landscaped entry court",
        caption: "Entry court and drought-tolerant Texas native landscaping.",
      },
    ],
    narrative: {
      challenge:
        "Designing a high-traffic retail and commercial bakery facility capable of handling peak holiday volumes without customer bottlenecks.",
      constraints:
        "Strict US foodservice health codes, high internal oven heat loads, and dual highway-exit vehicular circulation.",
      strategy:
        "Separated back-of-house logistics from front-of-house hospitality while using heat-recovery ventilation and high-R insulated masonry envelopes.",
      outcomes:
        "Increased peak-hour transaction throughput and lowered summer HVAC load despite heavy commercial baking operations.",
    },
    artifacts: [
      {
        title: "Customer Flow & Kitchen MEP Zoning",
        type: "Diagram",
        caption: "Fig 01. Separation of commercial cold-chain deliveries, baking production, and retail queueing.",
        summary: "Zero cross-contamination paths between freight dock and guest retail zones.",
        metrics: [
          { label: "Building Area", value: "1,850 m²" },
          { label: "Code Compliance", value: "IBC / ASHRAE 90.1" },
          { label: "Region", value: "Texas, USA" },
        ],
      },
    ],
  },
  {
    slug: "casona-la-fortuna",
    name: "Casona La Fortuna",
    typology: "Sustainable Hospitality & Vernacular Reuse",
    serviceSlug: "sustainable-architecture-bim",
    region: "Americas",
    location: "La Fortuna, Arenal, Costa Rica",
    year: "2023",
    area: "2,100 m²",
    status: "Design Concept",
    clientSector: "Boutique Hospitality",
    certifications: ["Passive Tropical Design", "CFIA Certified"],
    summary:
      "Contemporary reinterpretation of the traditional tropical hacienda, framing views of Arenal Volcano through deep verandas and timber louvers.",
    heroImage: {
      src: "/images/projects/casona-la-fortuna/1.jpg",
      width: 1920,
      height: 1080,
      alt: "Modern tropical hacienda pavilion with pitched roof and timber veranda in La Fortuna",
      caption: "Main hospitality volume with deep protective roof overhangs against tropical rain.",
    },
    gallery: [
      {
        src: "/images/projects/casona-la-fortuna/2.jpg",
        width: 1920,
        height: 1080,
        alt: "Shaded outdoor dining terrace with timber columns and volcanic stone",
        caption: "Volcanic stone plinth and locally sourced teak colonnade.",
      },
      {
        src: "/images/projects/casona-la-fortuna/3.jpg",
        width: 1920,
        height: 1080,
        alt: "Courtyard pool and tropical garden framed by pitched roof pavilions",
        caption: "Central courtyard creating passive evaporative cooling.",
      },
      {
        src: "/images/projects/casona-la-fortuna/4.jpg",
        width: 1920,
        height: 1080,
        alt: "Dusk lighting view of Casona La Fortuna veranda",
        caption: "Warm evening architectural lighting integrated into timber soffits.",
      },
    ],
    narrative: {
      challenge:
        "Creating a luxury hospitality retreat in one of Central America's wettest microclimates while celebrating regional vernacular craft.",
      constraints:
        "Over 3,500 mm annual rainfall, high relative humidity, and volcanic seismic exposure.",
      strategy:
        "Steeply pitched standing-seam roofs with 2.4-meter eaves protect operable timber shutters, enabling continuous cross-ventilation even during tropical downpours.",
      outcomes:
        "Delivers authentic sense of place with dramatically reduced envelope maintenance and cooling energy.",
    },
    artifacts: [
      {
        title: "Tropical Rain-Screen & Cross-Ventilation Section",
        type: "Diagram",
        caption: "Fig 01. Deep eaves and operable louvers enabling natural ventilation during heavy rain.",
        summary: "Roof pitch and guttering sized for intense tropical cloudbursts and rainwater cistern capture.",
        metrics: [
          { label: "Eave Overhang", value: "2.4 m" },
          { label: "Cross-Ventilation", value: "100% Suites" },
          { label: "Local Materials", value: "75%+" },
        ],
      },
    ],
  },
  {
    slug: "casa-ponte",
    name: "Casa Ponte",
    typology: "Sustainable Residential",
    serviceSlug: "sustainable-architecture-bim",
    region: "Americas",
    location: "Escazú, San José, Costa Rica",
    year: "2019",
    area: "780 m²",
    status: "Built",
    clientSector: "Private Residential",
    certifications: ["Bioclimatic Design", "CFIA Certified"],
    summary:
      "A cantilevered hillside residence bridging a natural ravine with exposed steel, board-formed concrete, and panoramic valley glazing.",
    heroImage: {
      src: "/images/projects/casa-ponte/1.jpg",
      width: 639,
      height: 426,
      alt: "Cantilevered modern residence of concrete, glass, and steel over green hillside",
      caption: "Primary living bridge spanning the sloped site without disrupting natural drainage.",
    },
    gallery: [
      {
        src: "/images/projects/casa-ponte/2.jpg",
        width: 640,
        height: 480,
        alt: "Double-height living space with floor-to-ceiling valley views",
        caption: "Daylit double-height gallery with acoustic timber ceiling.",
      },
      {
        src: "/images/projects/casa-ponte/3.jpg",
        width: 639,
        height: 426,
        alt: "Architectural staircase and glass bridge interior",
        caption: "Suspended steel stair connecting private and social wings.",
      },
      {
        src: "/images/projects/casa-ponte/4.jpg",
        width: 639,
        height: 426,
        alt: "Evening exterior terrace overlooking Central Valley",
        caption: "Protected west terrace with motorized solar shading.",
      },
    ],
    narrative: {
      challenge:
        "Building a spacious family residence on a steep, bisected hillside lot without heavy retaining walls or ecological disruption.",
      constraints:
        "35° slope gradient, seasonal ravine runoff, and strong afternoon western sun.",
      strategy:
        "Conceived the house as an inhabited structural bridge anchored on two minimal concrete piers, leaving the natural ravine intact below.",
      outcomes:
        "Preserved site hydrology and achieved natural thermal comfort year-round without mechanical air conditioning in living zones.",
    },
    artifacts: [
      {
        title: "Bridge Pier Foundation & Ravine Preservation",
        type: "Massing Study",
        caption: "Fig 01. Minimizing ground disturbance by spanning the natural drainage channel.",
        summary: "Reduced concrete foundation volume by 30% compared to conventional stepped retaining walls.",
        metrics: [
          { label: "Foundation Footprint", value: "−30% Concrete" },
          { label: "Natural Ventilation", value: "100% Living Areas" },
          { label: "Status", value: "Built & Occupied" },
        ],
      },
    ],
  },
  {
    slug: "yoav-residences",
    name: "Yoav Residences",
    typology: "Sustainable Residential",
    serviceSlug: "sustainable-architecture-bim",
    region: "Americas",
    location: "Santa Ana, San José, Costa Rica",
    year: "2024",
    area: "1,150 m²",
    status: "In Progress",
    clientSector: "Private Residential",
    certifications: ["Neuroarchitecture Informed", "BIM LOD 350"],
    summary:
      "Minimalist monolithic residences pairing architectural concrete, warm cedar soffits, and biophilic courtyard transitions.",
    heroImage: {
      src: "/images/projects/yoav-residences/1.jpg",
      width: 1920,
      height: 1080,
      alt: "Minimalist contemporary residence with floating white planes and warm timber soffits",
      caption: "Street elevation balancing privacy, cantilevered shade planes, and biophilic entry landscaping.",
    },
    gallery: [
      {
        src: "/images/projects/yoav-residences/2.jpg",
        width: 1920,
        height: 1080,
        alt: "Rear garden facade with floor-to-ceiling glazing and covered pool terrace",
        caption: "Seamless indoor-outdoor living terrace opening onto the lap pool.",
      },
      {
        src: "/images/projects/yoav-residences/3.jpg",
        width: 1920,
        height: 1080,
        alt: "Architectural courtyard detail with water feature and natural stone",
        caption: "Biophilic entry court designed to lower cognitive stress upon arrival.",
      },
      {
        src: "/images/projects/yoav-residences/4.jpg",
        width: 1920,
        height: 1080,
        alt: "Night architectural view of illuminated cantilevered living volume",
        caption: "Warm indirect architectural lighting accentuating floating horizontal slabs.",
      },
    ],
    narrative: {
      challenge:
        "Delivering a serene, neuroarchitecture-informed residential compound that maximizes indoor-outdoor living in a warm valley microclimate.",
      constraints:
        "High solar heat gain on west-facing glazing and strict gated-community height and setback envelopes.",
      strategy:
        "Deep cantilevered roof slabs shade every glass plane, while water features and cross-axial courtyards cool incoming breezes.",
      outcomes:
        "Delivered full BIM LOD 350 coordination for clash-free MEP installation and rapid structural execution.",
    },
    artifacts: [
      {
        title: "Neuroarchitecture & Biophilic Sightline Study",
        type: "Diagram",
        caption: "Fig 01. Calibration of natural light, greenery views, and acoustic zoning for occupant wellbeing.",
        summary: "Every primary room maintains dual-aspect daylighting and direct visual access to water or vegetation.",
        metrics: [
          { label: "BIM Level", value: "LOD 350" },
          { label: "Dual-Aspect Rooms", value: "100%" },
          { label: "Glazing Shading", value: "85% Shaded" },
        ],
      },
    ],
  },
];

function toTitleCase(str: string): string {
  return str
    .toLowerCase()
    .split(/\s+/)
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function classifyProject(folder: string): {
  typology: string;
  serviceSlug: string;
  clientSector: string;
  location: string;
} {
  const u = folder.toUpperCase();
  if (
    u.includes("LAW") ||
    u.includes("ABOGADOS") ||
    u.includes("BAKERY") ||
    u.includes("FERRETERIA") ||
    u.includes("SUPERMERCADO") ||
    u.includes("COMERCIO") ||
    u.includes("GRUPO") ||
    u.includes("MONACO") ||
    u.includes("PH ")
  ) {
    return {
      typology: "Commercial & Corporate Architecture",
      serviceSlug: "sustainable-architecture-bim",
      clientSector: "Commercial & Corporate",
      location: "San José, Costa Rica",
    };
  }
  if (
    u.includes("HACIENDA") ||
    u.includes("RETREAT") ||
    u.includes("LODGE") ||
    u.includes("RESORT") ||
    u.includes("AIRBNB") ||
    u.includes("VILLAGE") ||
    u.includes("VILLAS") ||
    u.includes("VIEWS") ||
    u.includes("PACIFICO") ||
    u.includes("ATLANTICO") ||
    u.includes("FARO") ||
    u.includes("BAJOS DEL TORO") ||
    u.includes("RESIDENCIAS") ||
    u.includes("COMMUNITY") ||
    u.includes("LA ESTANCIA") ||
    u.includes("SEA")
  ) {
    return {
      typology: "Hospitality & Master Planning",
      serviceSlug: "esg-sustainability-certification",
      clientSector: "Hospitality & Master Development",
      location: "Costa Rica",
    };
  }
  if (
    u.includes("SCHOOL") ||
    u.includes("ANDE") ||
    u.includes("CAPPELLA") ||
    u.includes("PARQUE") ||
    u.includes("CINCHONA") ||
    u.includes("PLANTA")
  ) {
    return {
      typology: "Civic, Institutional & Infrastructure",
      serviceSlug: "giga-project-lean-advisory",
      clientSector: "Institutional & Public Realm",
      location: "Costa Rica",
    };
  }
  return {
    typology: "Sustainable Residential",
    serviceSlug: "sustainable-architecture-bim",
    clientSector: "Private Residential",
    location: "Costa Rica",
  };
}

const featuredSlugs = new Set(FEATURED_PROJECTS.map((p) => p.slug));

const ADDITIONAL_PROJECTS: Project[] = (manifest as ManifestEntry[])
  .filter((entry) => !featuredSlugs.has(entry.slug) && entry.images.length > 0)
  .map((entry) => {
    const name = toTitleCase(entry.folder);
    const meta = classifyProject(entry.folder);
    const hero = entry.images[0];
    const gallery = entry.images.slice(1).map((img, idx) => ({
      src: img.src,
      width: img.width,
      height: img.height,
      alt: `${name} — ${meta.typology} architectural view ${idx + 2}`,
      caption: `${name} — Architectural documentation view 0${idx + 2}.`,
    }));

    return {
      slug: entry.slug,
      name,
      typology: meta.typology,
      serviceSlug: meta.serviceSlug,
      region: "Americas",
      location: meta.location,
      year: "2010–2024",
      area: "Custom Commission",
      status: "Built",
      clientSector: meta.clientSector,
      certifications: ["CFIA Certified", "Bioclimatic Design"],
      summary: `Bioclimatic ${meta.typology.toLowerCase()} commission for ${name}, integrating passive solar orientation, natural ventilation, and durable regional materiality.`,
      heroImage: {
        src: hero.src,
        width: hero.width,
        height: hero.height,
        alt: `${name} — ${meta.typology} in ${meta.location}`,
        caption: `${name} — Primary architectural perspective.`,
        credit: "ER Sustainable Architecture",
      },
      gallery,
      narrative: {
        challenge: `Delivering a climate-responsive ${meta.typology.toLowerCase()} project for ${name} that balances spatial clarity, structural efficiency, and long-term operational durability.`,
        constraints: `Site topography, tropical solar exposure and seasonal rainfall, local municipal permitting, and strict construction budget discipline.`,
        strategy: `Applied passive orientation, deep protective overhangs, cross-ventilation corridors, and coordinated technical documentation from schematic design through delivery.`,
        outcomes: `Achieved natural daylighting, reduced mechanical cooling reliance, and cohesive integration with the surrounding landscape and urban fabric.`,
      },
      artifacts: [
        {
          title: "Bioclimatic Orientation & Envelope Strategy",
          type: "Diagram",
          caption: `Fig 01. Passive shading, daylighting, and structural coordination framework for ${name}.`,
          summary: "Passive thermal envelope calibrated to site microclimate and prevailing wind corridors.",
          metrics: [
            { label: "Delivery Standard", value: "CFIA / AIA" },
            { label: "Ventilation", value: "Cross-Flow" },
            { label: "Documentation", value: `${entry.images.length} Views` },
          ],
        },
      ],
    };
  });

const manifestBySlug = new Map(
  (manifest as ManifestEntry[]).map((m) => [m.slug, m.images])
);

const ENRICHED_FEATURED_PROJECTS: Project[] = FEATURED_PROJECTS.map((p) => {
  const mImages = manifestBySlug.get(p.slug);
  if (!mImages || mImages.length <= 1 + p.gallery.length) return p;
  const existingSrcs = new Set([p.heroImage.src, ...p.gallery.map((g) => g.src)]);
  const extraGallery = mImages
    .filter((img) => !existingSrcs.has(img.src))
    .map((img, idx) => ({
      src: img.src,
      width: img.width,
      height: img.height,
      alt: `${p.name} — ${p.typology} architectural view ${p.gallery.length + idx + 2}`,
      caption: `${p.name} — Architectural documentation view ${p.gallery.length + idx + 2}.`,
    }));
  return {
    ...p,
    gallery: [...p.gallery, ...extraGallery],
  };
});

export const PROJECTS: Project[] = [...ENRICHED_FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
