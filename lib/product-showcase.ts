import type { MexColorTone } from "@/components/brand/MexHighlight";

export type ProductShowcaseMeta = {
  image: string;
  alt: string;
  /** Subtle ambient MEX rim glow behind the standalone product */
  glowClass: string;
  /** Keyword highlight tone for the concise editorial tagline */
  accentTone: MexColorTone;
  /** Short Apple-style editorial subtitle (stays strictly faithful to verified product MDX copy) */
  shortLead: string;
  /** Highlighted phrase inside shortLead */
  highlightPhrase: string;
};

export const PRODUCT_SHOWCASE_MAP: Record<string, ProductShowcaseMeta> = {
  "crate-pouch-counting": {
    image: "/products/showcase/crate-pouch-counting.png",
    alt: "MEX Crate & Pouch Counting standalone edge vision camera mounted above a dairy crate conveyor",
    glowClass:
      "from-brand-magenta/18 via-brand-blue/14 to-brand-cyan/18",
    accentTone: "magenta",
    shortLead: "Edge-AI crate auditing, multi-SKU pouch counting & shift reports.",
    highlightPhrase: "Edge-AI crate auditing",
  },
  heatwatch: {
    image: "/products/showcase/heatwatch.png",
    alt: "MEX HeatWatch flush-mount industrial touchscreen kiosk paired with an 8-channel RTD sensor module",
    glowClass:
      "from-brand-violet/18 via-brand-blue/14 to-brand-cyan/18",
    accentTone: "cyan",
    shortLead: "24/7 RTD temperature monitoring, instant alarms & audit logs.",
    highlightPhrase: "24/7 RTD temperature monitoring",
  },
  "bottle-counting": {
    image: "/products/showcase/bottle-counting.png",
    alt: "MEX Bottle Detection & Counting overhead machine-vision camera scanning bottles on a conveyor rail",
    glowClass:
      "from-brand-magenta/16 via-brand-violet/14 to-brand-cyan/16",
    accentTone: "magenta",
    shortLead: "Real-time AI bottle counting trained on your own line.",
    highlightPhrase: "Real-time AI bottle counting",
  },
  "data-logger": {
    image: "/products/showcase/data-logger.png",
    alt: "MEX Data Logger precision-machined DIN-rail industrial PLC edge telemetry appliance",
    glowClass:
      "from-brand-blue/20 via-brand-sky/14 to-brand-cyan/18",
    accentTone: "blue",
    shortLead: "1-second PLC logging, browser dashboards & auto shift reports.",
    highlightPhrase: "1-second PLC logging",
  },
  dashboards: {
    image: "/products/showcase/dashboards.png",
    alt: "MEX Dashboards frameless pro monitor and tablet displaying live energy and operations visuals",
    glowClass:
      "from-brand-cyan/18 via-brand-blue/14 to-brand-magenta/14",
    accentTone: "cyan",
    shortLead: "Live energy & operations dashboards with one-click reports.",
    highlightPhrase: "Live energy & operations dashboards",
  },
  "twinforge-studio": {
    image: "/products/showcase/twinforge-studio.png",
    alt: "MEX TwinForge Studio workstation displaying a 3D digital twin pasteuriser process skid",
    glowClass:
      "from-brand-violet/18 via-brand-magenta/14 to-brand-cyan/18",
    accentTone: "violet",
    shortLead: "Virtual commissioning & automated FAT before you reach site.",
    highlightPhrase: "Virtual commissioning & automated FAT",
  },
};

export function getProductShowcaseMeta(slug: string): ProductShowcaseMeta | null {
  return PRODUCT_SHOWCASE_MAP[slug] ?? null;
}

