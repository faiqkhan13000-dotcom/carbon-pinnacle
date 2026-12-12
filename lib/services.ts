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

export interface OutcomeService {
  id: string;
  number: string;
  question: string;
  description: string;
  serviceName: string;
  serviceId: string;
  href: string;
  turnaround: string;
  overview: string;
  frameworks: string[];
  whatsIncluded: string[];
}

export const OUTCOME_SERVICES: OutcomeService[] = [
  {
    id: "TENDER_NHS_CRP",
    number: "01",
    question: "Need a Carbon Reduction Plan for a Tender or NHS Contract?",
    description:
      "Bidding for a government contract, NHS contract, NHS Carbon Framework or NHS Evergreen Supply Chain tender? We can help you meet procurement and carbon reporting requirements with a professionally prepared Carbon Reduction Plan, aligned with PPN 006 and relevant NHS sustainability requirements.",
    serviceName: "Carbon Reduction Plans & Tender Compliance",
    serviceId: "PPN_006",
    href: "/ppn-006",
    turnaround: "5–10 business days (expedited available)",
    overview:
      "Professionally prepared, compliant Carbon Reduction Plans built for UK central government tenders, NHS contracts, the NHS Carbon Framework, and NHS Evergreen Supply Chain submissions.",
    frameworks: [
      "PPN 006 / PPN 006-aligned reporting",
      "NHS Carbon Framework & NHS Evergreen Supply Chain",
      "GHG Protocol & DEFRA/DESNZ conversion factors",
    ],
    whatsIncluded: [
      "Baseline Scope 1, Scope 2, and required Scope 3 emissions calculations",
      "Net Zero commitment statement and clear emissions reduction targets",
      "Completed and planned carbon reduction measures tailored to your business",
      "Publication-ready Carbon Reduction Plan formatted for director sign-off and tender portals",
    ],
  },
  {
    id: "CARBON_ENERGY_REPORTING",
    number: "02",
    question: "I Need Help with Carbon & Energy Reporting",
    description:
      "Been asked to report your emissions or meet SECR requirements? We'll take care of the calculations and reporting, helping you understand your obligations and report with confidence.",
    serviceName: "Carbon & Energy Reporting",
    serviceId: "SECR",
    href: "/secr",
    turnaround: "5–10 business days",
    overview:
      "End-to-end energy and emissions reporting support for UK businesses meeting statutory SECR disclosures or formal stakeholder reporting obligations.",
    frameworks: [
      "Streamlined Energy and Carbon Reporting (SECR)",
      "Companies Act 2006 Directors' Report disclosures",
      "DEFRA/DESNZ conversion factors & GHG Protocol",
    ],
    whatsIncluded: [
      "Collection and verification of gas, electricity, and transport energy data",
      "Scope 1 and Scope 2 greenhouse gas calculations in tonnes of CO₂e",
      "Intensity ratio selection and calculation plus year-on-year comparisons",
      "Energy efficiency narrative and audit-ready disclosure tables for your Directors' Report",
    ],
  },
  {
    id: "SUPPLY_CHAIN_NHS",
    number: "03",
    question: "I Need to Meet Customer, Supply Chain or NHS Requirements",
    description:
      "Have customers asking for your Scope 1, 2 and 3 emissions data? Supplying the NHS and need help meeting its carbon reporting requirements? We'll help you understand what's needed, measure your emissions and prepare the reports your customers and supply chain require.",
    serviceName: "Supply Chain Sustainability & Carbon Management",
    serviceId: "SCOPE_3",
    href: "/carbon-footprint",
    turnaround: "7–14 business days",
    overview:
      "Practical emissions measurement and reporting support to satisfy corporate supply chain questionnaires, Scope 3 data requests, and NHS supplier sustainability requirements.",
    frameworks: [
      "GHG Protocol Corporate & Scope 3 Standards",
      "NHS Supplier Sustainability & Evergreen expectations",
      "DEFRA/DESNZ conversion factors",
    ],
    whatsIncluded: [
      "Clarification of exact customer, supply chain, or NHS reporting expectations",
      "Scope 1, 2, and relevant Scope 3 calculations (purchased goods, travel, freight, waste)",
      "Transparent calculation workings and documented assumptions for buyer review",
      "Customer-ready emissions reports and ongoing carbon management guidance",
    ],
  },
  {
    id: "FOOTPRINT_NET_ZERO",
    number: "04",
    question: "I Want to Measure My Carbon Footprint & Work Towards Net Zero or Carbon Neutrality",
    description:
      "Want to understand your organisation's environmental impact, reduce emissions and work towards your sustainability goals? We'll help you measure your carbon footprint and develop a practical strategy to reduce emissions and progress towards Net Zero or Carbon Neutrality.",
    serviceName: "Carbon Footprinting & Net Zero Strategy",
    serviceId: "CARBON_FOOTPRINT",
    href: "/consultancy",
    turnaround: "5–12 business days",
    overview:
      "Comprehensive organisational carbon footprint measurement paired with a practical, commercially realistic decarbonisation roadmap towards Net Zero or Carbon Neutrality.",
    frameworks: [
      "GHG Protocol Corporate Standard",
      "DEFRA/DESNZ conversion factors",
      "Practical Net Zero & Carbon Neutrality pathways",
    ],
    whatsIncluded: [
      "Full organisational carbon footprint across Scope 1, Scope 2, and key Scope 3 sources",
      "Hotspot analysis identifying your largest emissions drivers across operations",
      "Prioritised, practical emissions reduction strategy and implementation milestones",
      "Structured baseline report to track year-on-year progress towards Net Zero or Carbon Neutrality",
    ],
  },
];
