const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const fallbackSiteUrl = vercelHost
  ? `https://${vercelHost.replace(/^https?:\/\//, "")}`
  : "https://samarth-enterprises.example";

export const site = {
  name: "Samarth Enterprises",
  shortName: "Samarth",
  tagline:
    "Complete Fire Protection Solutions. Engineered for Safety. Built on Reliability.",
  description:
    "Samarth Enterprises supplies fire protection equipment and supports fire fighting system installation, fire extinguisher refilling and annual maintenance — including hydrant systems, sprinklers, extinguishers, hose reels and fire doors.",
  phone: "8928192136",
  phoneDisplay: "+91 89281 92136",
  phoneHref: "tel:+918928192136",
  whatsapp: "918928192136",
  whatsappUrl: "https://wa.me/918928192136",
  email: "samarthenterprises0124@gmail.com",
  emailHref: "mailto:samarthenterprises0124@gmail.com",
  address: {
    line1: "Room No. 6, Ganesh Bhuvan CHS",
    line2: "Tank Road, Bhandup West",
    city: "Mumbai",
    region: "Maharashtra",
    postalCode: "400078",
    country: "IN",
  },
  addressDisplay:
    "Room No. 6, Ganesh Bhuvan CHS, Tank Road, Bhandup West, Mumbai 400078",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl,
  title:
    "Samarth Enterprises | Fire Protection Equipment & Fire Fighting Systems",
  ogAlt:
    "Red fire sprinkler riser pipes on an industrial building — Samarth Enterprises fire protection systems",
};

export const navLinks = [
  { label: "About", href: "#about", section: "about" },
  { label: "Solutions", href: "#expertise", section: "expertise" },
  { label: "Products", href: "#products", section: "products" },
  { label: "Projects", href: "#projects", section: "projects" },
  { label: "Contact", href: "#contact", section: "contact" },
];

export const hero = {
  eyebrow: "Fire Protection & Engineering Solutions",
  headline: ["Engineering", "Fire Safety"],
  disciplines: ["Design", "Supply", "Installation", "Maintenance"],
  supporting:
    "Complete fire protection solutions, from advanced hydrant systems and safety equipment to professional installation and annual maintenance.",
  primaryCta: "Request a Quote",
  secondaryCta: "Explore Solutions",
  image: "/images/hero-architecture.jpg",
  imageAlt:
    "Abstract white folded architectural ceiling with soft natural light.",
  caption: "Sprinkler head / automatic response",
  location: "Bhandup West / Mumbai",
  marquee: [
    "Fire Extinguishers",
    "Hydrant Systems",
    "Sprinkler Systems",
    "Hose Reels",
    "Fire Doors",
    "Detection & Alarm",
    "Gas Suppression",
    "Personal Protective Equipment",
  ],
};

export const introduction = {
  eyebrow: "Introduction",
  headline: "SAFETY IS NOT AN AFTERTHOUGHT. IT IS A SYSTEM.",
  paragraphs: [
    "Samarth Enterprises is a growing name in the fire fighting industry, offering a focused selection of products and services intended to deliver turnkey, one-stop fire protection solutions.",
    "From fire extinguishers and hydrant system materials to sprinklers, hose reels, fire doors and personal protective equipment, we help bring the right equipment together for a project — and support installation, refilling and annual maintenance.",
    "Every requirement is different. Our role is to help you specify the right materials, source them as a complete package, and stay available after the system is in place.",
  ],
  image: "/images/intro-engineers.jpg",
  imageAlt:
    "Engineers in safety helmets reviewing a large industrial pipe during a site inspection.",
  caption: "Fig. 02 — On-site system review",
  note: "Supply · Installation · Refilling · Maintenance",
};

export const capabilities = [
  {
    number: "01",
    title: "Equipment Supply",
    description:
      "A complete range of fire protection equipment and accessories — from extinguishers and hydrant components to detection, suppression and personal protective equipment.",
    tags: ["Extinguishers", "Hydrants", "Sprinklers", "PPE"],
    href: "#products",
    linkLabel: "View the catalogue",
  },
  {
    number: "02",
    title: "System Installation",
    description:
      "Fire hydrant and sprinkler system materials and installation support for commercial, residential and industrial requirements.",
    tags: ["Hydrant systems", "Sprinklers", "Pipework", "Site support"],
    href: "#services",
    linkLabel: "Explore installation",
  },
  {
    number: "03",
    title: "Maintenance & Refilling",
    description:
      "Annual maintenance, servicing coordination and fire extinguisher refilling to help keep equipment ready for use.",
    tags: ["Annual maintenance", "Servicing", "Refilling"],
    href: "#services",
    linkLabel: "See maintenance support",
  },
];

export type ProductCategory = {
  key: string;
  letter: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
};

export const productCategories: ProductCategory[] = [
  {
    key: "extinguishing",
    letter: "A",
    title: "Fire Extinguishing Equipment",
    description:
      "Portable extinguishers for different fire classes and site conditions, supported by refilling services.",
    items: [
      "Dry Chemical Powder Extinguishers",
      "Mechanical Foam Extinguishers",
      "Clean Agent Fire Extinguishers",
    ],
    image: "/images/extinguisher-minimal.jpg",
    imageAlt:
      "A red fire extinguisher mounted against a clean white perforated wall.",
  },
  {
    key: "hydrant-water",
    letter: "B",
    title: "Hydrant & Water-Based Systems",
    description:
      "Hydrant system materials, hose cabinets and water-based fire fighting components for complete installations.",
    items: [
      "Fire Hydrant Systems",
      "Hydrant Valves",
      "Landing Valves",
      "Sprinkler Systems",
      "Fire Hose Boxes",
      "Hose Reel Drums",
      "Fire Hose Pipes",
    ],
    image: "/images/hose-reel.jpg",
    imageAlt:
      "Inside view of a red fire hose reel cabinet with a coiled hose and brass valve.",
  },
  {
    key: "detection",
    letter: "C",
    title: "Fire Detection & Alarm Systems",
    description:
      "Control panels, call points and detection devices for early warning and coordinated response.",
    items: [
      "Fire Alarm Control Panels",
      "Control Panel Components",
      "Manual Call Points",
      "Heat Detectors",
      "Smoke Detectors",
    ],
    image: "/images/alarm-ceiling.jpg",
    imageAlt:
      "A ceiling-mounted fire alarm detector photographed against a plain white ceiling.",
  },
  {
    key: "gas-suppression",
    letter: "D",
    title: "Gas-Based Fire Suppression",
    description:
      "CO2 and FM200 flooding systems for protected spaces, equipment rooms and specialist applications.",
    items: ["CO2 Flooding Systems", "FM200 Flooding Systems"],
    image: "/images/gas-cylinders.jpg",
    imageAlt:
      "Rows of red industrial gas cylinders stored in a secure racking system.",
  },
  {
    key: "fire-doors",
    letter: "E",
    title: "Fire Doors & Passive Protection",
    description:
      "Fire-rated doors and flame retardant materials that support passive fire protection across a building.",
    items: ["Fire Doors", "Flame Retardant Chemicals"],
    image: "/images/fire-door.jpg",
    imageAlt:
      "Green fire doors with red safety signage set into a stone building facade.",
  },
  {
    key: "ppe",
    letter: "F",
    title: "Personal Protective Equipment",
    description:
      "Site safety essentials for personnel working in and around fire-risk environments.",
    items: [
      "Industrial First Aid Kits",
      "Safety Helmets",
      "Safety Goggles",
      "Safety Gloves",
      "Safety Signage",
      "Body Protection Suits",
    ],
    image: "/images/worker-helmet.jpg",
    imageAlt:
      "An engineer wearing a safety helmet and protective clothing while inspecting industrial equipment.",
  },
  {
    key: "accessories",
    letter: "G",
    title: "Fire Fighting Accessories",
    description:
      "Connection, delivery and control accessories that complete hydrant and hose systems.",
    items: ["Inlet Breechings", "Couplings", "Nozzles & Branch Pipes"],
    image: "/images/couplings.jpg",
    imageAlt:
      "Close-up of red fire hose couplings and connectors resting on a concrete surface.",
  },
];

export const productsNote =
  "Product availability, specifications and delivery timelines are confirmed on enquiry.";

export type Project = {
  number: string;
  name: string;
  meta: string;
  image: string;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "RUSTOMJEE",
    meta: "Completed project reference",
    image: "/images/project-rustomjee.jpg",
    imageAlt:
      "Representative architectural photograph of a modern residential building facade with balconies.",
  },
  {
    number: "02",
    name: "ACME OZONE",
    meta: "Completed project reference",
    image: "/images/project-acme.jpg",
    imageAlt:
      "Representative architectural photograph of a contemporary commercial building with glazed facades.",
  },
  {
    number: "03",
    name: "KAPSTONE CONSTRUCTION",
    meta: "Completed project reference",
    image: "/images/project-kapstone.jpg",
    imageAlt:
      "Representative architectural photograph of a glass building under construction with a tower crane.",
  },
  {
    number: "04",
    name: "DHEERAJ ENCLAVE",
    meta: "Completed project reference",
    image: "/images/project-dheeraj.jpg",
    imageAlt:
      "Representative architectural photograph of a modern residential building facade.",
  },
  {
    number: "05",
    name: "RUNWAL",
    meta: "Completed project reference",
    image: "/images/project-runwal.jpg",
    imageAlt:
      "Representative architectural photograph of a high-rise residential tower facade.",
  },
];

export const projectsNote =
  "Project references are shared for professional experience only. Imagery is representative. Installation scope and project details are available on request.";

export type SystemComponent = {
  id: string;
  letter: string;
  name: string;
  role: string;
  description: string;
  hotspot: { x: number; y: number };
};

export const systemComponents: SystemComponent[] = [
  {
    id: "riser",
    letter: "A",
    name: "Fire Hydrant Piping",
    role: "Distribution",
    description:
      "The vertical riser and branch pipework that carry water from the pump room to hydrant and sprinkler connections across the building.",
    hotspot: { x: 330, y: 420 },
  },
  {
    id: "hydrant-valve",
    letter: "B",
    name: "Hydrant Valves",
    role: "Water delivery",
    description:
      "Landing valves provide a controlled connection point for fire hose lines at each floor, ready for manual fire fighting.",
    hotspot: { x: 500, y: 352 },
  },
  {
    id: "sprinkler",
    letter: "C",
    name: "Sprinkler Heads",
    role: "Automatic response",
    description:
      "Heat-activated sprinkler heads open individually above a fire, discharging water to control or suppress it while the alarm is raised.",
    hotspot: { x: 620, y: 202 },
  },
  {
    id: "hose-reel",
    letter: "D",
    name: "Hose Reel",
    role: "First response",
    description:
      "A compact, first-aid hose reel for quick manual response before a larger hose line is deployed.",
    hotspot: { x: 660, y: 365 },
  },
  {
    id: "hose-box",
    letter: "E",
    name: "Fire Hose Box",
    role: "Equipment access",
    description:
      "A cabinet for storing hose, branch pipes and nozzles at accessible locations around a building.",
    hotspot: { x: 770, y: 540 },
  },
  {
    id: "extinguisher",
    letter: "F",
    name: "Fire Extinguisher",
    role: "First response",
    description:
      "Portable first-response equipment for small fires and specific fire classes, supported by refilling and maintenance.",
    hotspot: { x: 863, y: 545 },
  },
];

export const systemNote =
  "Illustrative system diagram. Not to scale; actual layouts vary by site and system design.";

export const services = [
  {
    number: "01",
    title: "Fire Fighting System Installation",
    description:
      "Hydrant and sprinkler system materials, pipework coordination and installation support for new and upgraded fire protection systems.",
    image: "/images/pipeline-engineers.jpg",
    imageAlt:
      "An engineer in a safety helmet inspecting a large pipe at an industrial installation.",
    caption: "Fig. 05 — System installation",
  },
  {
    number: "02",
    title: "Fire Protection Equipment Supply",
    description:
      "A complete supply point for extinguishers, hydrants, valves, hose reels, fire doors, detection, suppression and personal protective equipment.",
    image: "/images/extinguishers-wall.jpg",
    imageAlt:
      "Two red fire extinguishers mounted in a dark industrial corridor.",
    caption: "Fig. 06 — Equipment supply",
  },
  {
    number: "03",
    title: "Fire Extinguisher Refilling",
    description:
      "Refilling support for serviceable extinguishers, with the right media for the extinguisher type and intended application.",
    image: "/images/extinguisher-minimal.jpg",
    imageAlt:
      "A red fire extinguisher mounted on a white wall, representing extinguisher servicing.",
    caption: "Fig. 07 — Refilling support",
  },
  {
    number: "04",
    title: "Annual Maintenance",
    description:
      "Scheduled maintenance support for fire fighting systems and equipment to help keep them in usable condition.",
    image: "/images/engineer-panel.jpg",
    imageAlt:
      "A technician in a safety helmet inspecting an industrial control panel.",
    caption: "Fig. 08 — Annual maintenance",
  },
];

export const servicesNote =
  "Service scope is confirmed per site requirement. Certification and inspection services are not claimed unless expressly agreed.";

export const vision = {
  quote: "To save lives, protect property, and keep organizations thriving.",
  values: [
    {
      number: "01",
      title: "SAFETY",
      description: "Safety is a part of everything we do.",
    },
    {
      number: "02",
      title: "INTEGRITY",
      description: "Integrity is how we conduct ourselves.",
    },
    {
      number: "03",
      title: "COMMITMENT",
      description: "Commitment to customers, employees and communities.",
    },
    {
      number: "04",
      title: "GROWTH",
      description:
        "Growth enables us to keep pace with an ever-changing world.",
    },
  ],
};

export const reasons = [
  {
    number: "01",
    title: "Complete Product Range",
    description:
      "Extinguishers, hydrant materials, sprinklers, detection, suppression, fire doors and personal protective equipment — sourced as one coordinated package.",
  },
  {
    number: "02",
    title: "Supply & Installation",
    description:
      "A single point of contact from materials and equipment supply through to on-site installation support.",
  },
  {
    number: "03",
    title: "Fire Protection Focus",
    description:
      "A dedicated focus on fire fighting equipment and systems, rather than a general building materials catalogue.",
  },
  {
    number: "04",
    title: "Maintenance & Refilling",
    description:
      "Support after installation, including annual maintenance coordination and fire extinguisher refilling.",
  },
  {
    number: "05",
    title: "Direct Assistance",
    description:
      "Speak directly with the team about a requirement, a product specification or a site-specific question.",
  },
];

export const requirementCategories = [
  "Fire Extinguishers",
  "Fire Hydrant System",
  "Sprinkler System",
  "Fire Fighting Equipment",
  "Installation",
  "Annual Maintenance",
  "Refilling",
  "Other",
];

export const footerLinks = {
  products: [
    { label: "Fire Extinguishers", href: "#products" },
    { label: "Hydrant & Water Systems", href: "#products" },
    { label: "Detection & Alarm", href: "#products" },
    { label: "Gas Suppression", href: "#products" },
    { label: "Fire Doors & Passive Protection", href: "#products" },
    { label: "Personal Protective Equipment", href: "#products" },
  ],
  services: [
    { label: "System Installation", href: "#services" },
    { label: "Equipment Supply", href: "#services" },
    { label: "Extinguisher Refilling", href: "#services" },
    { label: "Annual Maintenance", href: "#services" },
  ],
  company: [
    { label: "About", href: "#about" },
    { label: "Capabilities", href: "#expertise" },
    { label: "The System", href: "#system" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
};
