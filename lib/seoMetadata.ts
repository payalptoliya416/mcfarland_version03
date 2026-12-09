export interface CategoryMeta {
  title: string;
  getDescription: (company: string, url: string) => string;
}

export const CATEGORIES_DATA: Record<string, CategoryMeta> = {
  "skid-steer-loaders": {
    title: "Skid Steer Loaders",
    getDescription: (c, u) =>
      `Compare used skid steer loaders for construction and site work. View listings and bid or buy with ${c} on ${u}.`,
  },
  "backhoe-loaders": {
    title: "Backhoe Loaders",
    getDescription: (c, u) =>
      `Find used backhoe loaders and compare machine specifications. View listings and bid or buy with ${c} on ${u}.`,
  },
  "mini-excavators": {
    title: "Mini Excavators",
    getDescription: (c, u) =>
      `Explore compact digging equipment and compare used mini excavators. View listings and bid or buy with ${c} on ${u}.`,
  },
  "telehandlers": {
    title: "Telehandlers",
    getDescription: (c, u) =>
      `Compare used telehandlers for lifting and material handling. View listings and bid or buy with ${c} on ${u}.`,
  },
  "wheel-excavators": {
    title: "Wheel Excavators",
    getDescription: (c, u) =>
      `Explore used wheel excavators and review machine specifications. View listings and bid or buy with ${c} on ${u}.`,
  },
  "track-excavators": {
    title: "Track Excavators",
    getDescription: (c, u) =>
      `Find used track excavators for digging and earthmoving work. View listings and bid or buy with ${c} on ${u}.`,
  },
  "rollers": {
    title: "Rollers",
    getDescription: (c, u) =>
      `Compare used rollers for compaction and construction projects. View listings and bid or buy with ${c} on ${u}.`,
  },
  "farm-tractors": {
    title: "Farm Tractors",
    getDescription: (c, u) =>
      `Explore used farm tractors and compare agricultural equipment. View listings and bid or buy with ${c} on ${u}.`,
  },
  "graders": {
    title: "Graders",
    getDescription: (c, u) =>
      `Browse used graders for roadwork and site preparation. View listings and bid or buy with ${c} on ${u}.`,
  },
  "dumpers": {
    title: "Dumpers",
    getDescription: (c, u) =>
      `Explore used dumpers for moving materials around the jobsite. View listings and bid or buy with ${c} on ${u}.`,
  },
  "dozers": {
    title: "Dozers",
    getDescription: (c, u) =>
      `Compare used dozers for grading and earthmoving projects. View listings and bid or buy with ${c} on ${u}.`,
  },
  "wheel-loaders": {
    title: "Wheel Loaders",
    getDescription: (c, u) =>
      `Browse used wheel loaders for loading and material handling. View listings and bid or buy with ${c} on ${u}.`,
  },
  "harvesters": {
    title: "Harvesters",
    getDescription: (c, u) =>
      `Explore used harvesters and compare agricultural machinery. View listings and bid or buy with ${c} on ${u}.`,
  },
};

export const CATEGORY_ALIASES: Record<string, string> = {
  "skid-steer-loader": "skid-steer-loaders",
  "skid-steers": "skid-steer-loaders",
  "backhoe-loader": "backhoe-loaders",
  "backhoes": "backhoe-loaders",
  "mini-excavator": "mini-excavators",
  "telehandler": "telehandlers",
  "wheel-excavator": "wheel-excavators",
  "track-excavator": "track-excavators",
  "roller": "rollers",
  "farm-tractor": "farm-tractors",
  "tractors": "farm-tractors",
  "tractor": "farm-tractors",
  "grader": "graders",
  "motor-graders": "graders",
  "motor-grader": "graders",
  "dumper": "dumpers",
  "dump-trucks": "dumpers",
  "dump-truck": "dumpers",
  "dozer": "dozers",
  "bulldozers": "dozers",
  "bulldozer": "dozers",
  "wheel-loader": "wheel-loaders",
  "harvester": "harvesters",
  "combine-harvesters": "harvesters",
  "combine-harvester": "harvesters",
};

export const DEFAULT_COMPANY =
  process.env.NEXT_PUBLIC_COMPANY_NAME || "Mcfarland Equipment Auctions";
export const DEFAULT_URL =
  process.env.NEXT_PUBLIC_WEB_URL || "Mcfarland-Bids.com";

export const unslugify = (slug: string) => {
  if (!slug) return "";
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export function formatProductTitle(
  item: {
    year?: string | number | null;
    make?: string | null;
    model?: string | null;
    name?: string | null;
  },
  fallback?: string
): string {
  const parts = [item.year, item.make, item.model].filter(Boolean);
  if (parts.length > 0) return parts.join(" ");
  return item.name || fallback || "Machinery";
}

export function formatProductDescription(
  item: {
    year?: string | number | null;
    make?: string | null;
    model?: string | null;
    name?: string | null;
    working_hours?: string | number | null;
  },
  company: string = DEFAULT_COMPANY,
  url: string = DEFAULT_URL,
  fallback?: string
): string {
  const title = formatProductTitle(item, fallback);
  const hoursValue = item.working_hours
    ? String(item.working_hours).replace(/\s*(hours|hrs)\.?$/i, "").trim()
    : "";
  const hoursPart = hoursValue ? ` ${hoursValue} hours.` : "";
  return `Buy or bid on this ${title} at ${company} on ${url}.${hoursPart} View photos and specifications.`;
}
