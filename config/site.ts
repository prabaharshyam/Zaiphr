/**
 * Global business info. Edit freely - components read from here.
 */
export const site = {
  name: "Zaiphr Labs",
  shortName: "Zaiphr",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.zaiphrlabs.com",
  tagline: "The AI-Native Agency",
  /** The line under the logo lockup. */
  slogan: "Intelligence, encoded.",
  /** One sentence on what we do, in plain words. */
  category: "AI-native agency",
  /** The thesis the whole site proves. */
  thesis: { lead: "Your data is your edge.", follow: "We turn it into intelligence you own, and run it for you." },
  positioning:
    "Zaiphr is an AI-native agency. We don't hand you another tool to learn. We take on the work: we build the AI systems, run them on your behalf and report the result, with senior people accountable end to end.",
  description:
    "Zaiphr Labs is an AI-native agency. We deliver outcomes, not tools: private models, enterprise knowledge (RAG) systems, voice and chat agents, autonomous workflows, AI-native platforms and brands, built and run for you and owned by you.",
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
