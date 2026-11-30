export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  badge: string;
  tag: string;
  iconName: string;
  situation: string; // for "What brings you here?"
  problem: string; // Customer problem
  howWeHelp: string; // How Carbon Pinnacle Group helps
  description: string; // Short description
  turnaround: string;
  ctaText: string;
  href: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "CARBON_FOOTPRINT",
    number: "01",
    title: "Business Carbon Footprint Assessment",
    shortTitle: "Carbon Footprint",
    badge: "Scopes 1, 2 & 3",
    tag: "Organisational Footprint",
    iconName: "footprint",
    situation: "Need to measure your baseline emissions across direct operations, utility consumption, and key supply chain activities.",
    problem: "Lack of clarity on where emissions originate, missing baseline data, and uncertainty around conversion factors.",
    howWeHelp: "We map your complete emissions boundary, apply official DEFRA/DESNZ factors, and produce an audit-ready baseline report.",
    description: "A comprehensive baseline carbon accounting assessment aligned to the GHG Protocol Corporate Standard, covering Scope 1, 2, and key Scope 3 categories.",
    turnaround: "5–10 business days",
    ctaText: "Select Footprint Assessment",
    href: "/carbon-footprint",
  },
  {
    id: "CARBON_REDUCTION_PLAN",
    number: "02",
    title: "Carbon Reduction Plan",
    shortTitle: "Reduction Plan",
    badge: "Decarbonisation Roadmap",
    tag: "Corporate Decarbonisation",
    iconName: "trending-down",
    situation: "Require a structured, realistic roadmap to reduce corporate emissions and meet client or stakeholder expectations.",
    problem: "Generic sustainability targets without actionable reduction initiatives or practical financial feasibility.",
    howWeHelp: "We identify high-impact decarbonisation initiatives, calculate projected emissions savings, and establish structured reduction milestones.",
    description: "Actionable decarbonisation roadmaps tailored to your commercial realities, outlining practical emissions reduction milestones and operational interventions.",
    turnaround: "7–12 business days",
    ctaText: "Select Reduction Plan",
    href: "/consultancy",
  },
  {
    id: "PPN_006",
    number: "03",
    title: "PPN 006 Carbon Reduction Plan",
    shortTitle: "PPN 006 Plan",
    badge: "Public Sector Tenders",
    tag: "Tenders & Procurement",
    iconName: "document-check",
    situation: "Bidding for UK central government, NHS, or public sector contracts subject to PPN 006/21 procurement criteria.",
    problem: "Approaching tender submission deadlines and strict compliance scoring matrices where incomplete plans risk disqualification.",
    howWeHelp: "We rapidly prepare a fully conforming PPN 006 Carbon Reduction Plan with required Scope 1, 2, and five Scope 3 categories, ready for director sign-off.",
    description: "Conforming Carbon Reduction Plans specifically structured to satisfy UK public procurement criteria under PPN 006/21 for qualifying tenders.",
    turnaround: "5–10 business days (expedited available)",
    ctaText: "Select PPN 006 Plan",
    href: "/ppn-006",
  },
  {
    id: "SCOPE_3",
    number: "04",
    title: "Scope 3 Emissions Assessment",
    shortTitle: "Scope 3 Assessment",
    badge: "Value Chain Emissions",
    tag: "Supply Chain",
    iconName: "network",
    situation: "Facing supply-chain data requests or need to quantify indirect emissions from purchased goods, travel, transport, and waste.",
    problem: "Complex supply chain data collection, inconsistent vendor records, and sprawling value-chain accounting boundaries.",
    howWeHelp: "We evaluate relevant Scope 3 categories using hybrid spend-based and activity-based calculations with transparent assumptions.",
    description: "Dedicated value chain assessment quantifying upstream and downstream indirect emissions across relevant GHG Protocol categories.",
    turnaround: "7–14 business days",
    ctaText: "Select Scope 3 Assessment",
    href: "/carbon-footprint#scope-3",
  },
  {
    id: "SECR",
    number: "05",
    title: "SECR Reporting Support",
    shortTitle: "SECR Support",
    badge: "Statutory Reporting",
    tag: "Directors' Report",
    iconName: "clipboard-document-list",
    situation: "Qualifying large UK company or LLP preparing annual Directors' Report disclosures under the Companies Act 2006.",
    problem: "Year-end reporting deadlines, complex energy-to-carbon conversions, intensity metric selection, and energy efficiency narrative requirements.",
    howWeHelp: "We compile compliant SECR disclosure tables, compute suitable intensity ratios, document energy efficiency measures, and deliver an audit trail.",
    description: "End-to-end reporting support for qualifying large UK enterprises and LLPs under Streamlined Energy and Carbon Reporting regulations.",
    turnaround: "5–10 business days",
    ctaText: "Select SECR Support",
    href: "/secr",
  },
  {
    id: "EMBODIED_CARBON",
    number: "06",
    title: "Embodied Carbon Reporting",
    shortTitle: "Embodied Carbon",
    badge: "Built Environment",
    tag: "Materials & Assets",
    iconName: "building-office-2",
    situation: "Developing, constructing, or refurbishing property assets where clients, planners, or investors require upfront embodied carbon data.",
    problem: "Meeting whole-life carbon planning requirements, client specifications, and complex material bill of quantities assessments.",
    howWeHelp: "We calculate upfront and lifecycle embodied emissions (A1–A5 stages and beyond) aligned with recognised built-environment standards like RICS.",
    description: "Detailed quantification of emissions embodied in construction materials, transport, and assembly for built assets and infrastructure projects.",
    turnaround: "10–15 business days",
    ctaText: "Select Embodied Carbon",
    href: "/contact?service=EMBODIED_CARBON",
  },
  {
    id: "LCA",
    number: "07",
    title: "Life Cycle Assessment (LCA)",
    shortTitle: "Life Cycle Assessment",
    badge: "Product & System Level",
    tag: "ISO 14040/44",
    iconName: "arrow-path",
    situation: "Need to evaluate the complete environmental footprint of a product, material, or system from raw material extraction to end of life.",
    problem: "Demands from commercial buyers for verifiable environmental performance, EPD readiness, or comparative material evaluations.",
    howWeHelp: "We model cradle-to-gate or cradle-to-grave lifecycle stages using ISO 14040/44 frameworks and peer-reviewed inventory databases.",
    description: "Rigorous product or system-level environmental evaluations assessing cradle-to-grave or cradle-to-gate impacts across defined lifecycle stages.",
    turnaround: "15–20 business days",
    ctaText: "Select LCA Support",
    href: "/contact?service=LCA",
  },
];
