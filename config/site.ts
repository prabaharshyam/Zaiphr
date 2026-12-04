/**
 * Global business info. Edit freely - components read from here.
 */
export const site = {
  name: "Zaiphr Labs",
  shortName: "Zaiphr",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.zaiphrlabs.com",
  tagline: "Applied AI for the Enterprise",
  /** The line under the logo lockup. */
  slogan: "Intelligence, encoded.",
  /** One sentence on what we do, in plain words. */
  category: "applied AI company",
  /** The thesis the whole site proves. */
  thesis: { lead: "Your data is your edge.", follow: "We turn it into intelligence you own." },
  positioning:
    "Zaiphr designs, builds and runs private models, AI agents and the platforms they power, for companies that intend to lead their category.",
  description:
    "Zaiphr Labs is an applied AI company. We build private models, enterprise knowledge (RAG) systems, voice and chat agents, autonomous workflows, AI-native platforms and brands, for companies worldwide.",
  email: "shyam@zaiphr.in",
  phone: "+91 86087 61359",
  whatsapp: "918608761359", // digits only, used for wa.me links
  calendlyUrl: "https://calendly.com/prabaharshyam/30min",
  location: "Global · Remote-first",
  currency: { default: "INR" as "INR" | "USD", usdToInr: 84 },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/zaiphr_labs/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/zaiphr-lab/" },
    { label: "X", href: "https://x.com/shyamprabahar" },
    { label: "YouTube", href: "https://www.youtube.com/@Shyamspeakz" },
  ],
} as const;

export type Site = typeof site;
