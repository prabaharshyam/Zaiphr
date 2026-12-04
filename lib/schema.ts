import { site } from "@/config/site";
import { about } from "@/config/about";
import { services } from "@/config/services";

/**
 * schema.org building blocks. Every page links back to the same Organization, WebSite and founder
 * entities by `@id`, so search engines and AI assistants build one consistent picture of the company
 * ("Zaiphr Labs", not the unrelated firms that share the name).
 */
export const ids = {
  org: `${site.url}/#org`,
  website: `${site.url}/#website`,
  founder: `${site.url}/about#founder`,
};

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);

export const founderSchema = () => ({
  "@type": "Person",
  "@id": ids.founder,
  name: about.founder.name,
  jobTitle: about.founder.role,
  description: about.founder.bio[0],
  image: abs(about.founder.photo),
  url: `${site.url}/about#founder`,
  worksFor: { "@id": ids.org },
  sameAs: [about.founder.linkedin, "https://x.com/shyamprabahar", "https://www.youtube.com/@Shyamspeakz"],
  knowsAbout: ["Applied AI", "Private AI models", "LLM fine-tuning", "Retrieval-augmented generation", "AI agents", "Product management", "Brand strategy", "Growth marketing"],
});

export const organizationSchema = () => ({
  "@type": ["Organization", "ProfessionalService"],
  "@id": ids.org,
  name: site.name,
  alternateName: ["Zaiphr", "zaiphrlabs.com"],
  url: site.url,
  logo: { "@type": "ImageObject", url: abs("/icon-512.png"), width: 512, height: 512 },
  image: abs("/og/home.jpg"),
  description: site.description,
  slogan: site.slogan,
  foundingDate: "2026",
  email: site.email,
  telephone: site.phone.replace(/\s/g, ""),
  areaServed: "Worldwide",
  // Disambiguation for answer engines: this entity is not the similarly named consultancy elsewhere.
  disambiguatingDescription:
    "Zaiphr Labs (zaiphrlabs.com) is an applied AI company founded in 2026 by Shyam Prabahar. It is not affiliated with other companies that use the name Zaiphr.",
  knowsAbout: [
    "Custom model training",
    "LLM fine-tuning",
    "Private AI deployment",
    "Retrieval-augmented generation (RAG)",
    "Enterprise search",
    "AI voice agents",
    "Conversational AI",
    "Agentic AI",
    "Workflow automation",
    "AI evaluation",
    "AI-native product engineering",
    "Generative engine optimization",
    "Brand strategy",
  ],
  founder: { "@id": ids.founder },
  employee: [{ "@id": ids.founder }],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Applied AI capabilities",
    itemListElement: services.map((x) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: x.title, description: x.summary, url: `${site.url}/services/${x.slug}` },
    })),
  },
  sameAs: site.socials.map((x) => x.href),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email,
    telephone: site.phone.replace(/\s/g, ""),
    url: `${site.url}/contact`,
    availableLanguage: ["English"],
    areaServed: "Worldwide",
  },
});

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": ids.website,
  name: site.name,
  alternateName: ["Zaiphr", "zaiphrlabs.com"],
  description: site.description,
  url: site.url,
  publisher: { "@id": ids.org },
  inLanguage: "en",
});

/** The site-wide graph: rendered once in the root layout. */
export const siteGraph = () => ({
  "@context": "https://schema.org",
  "@graph": [organizationSchema(), websiteSchema(), founderSchema()],
});

export const breadcrumbSchema = (items: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: path === "/" ? site.url : abs(path),
  })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** A page of the site, tied to the WebSite and Organization. */
export const webPageSchema = ({
  type = "WebPage",
  path,
  name,
  description,
  extra = {},
}: {
  type?: string;
  path: string;
  name: string;
  description: string;
  extra?: Record<string, unknown>;
}) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": `${abs(path)}#webpage`,
  url: abs(path),
  name,
  description,
  isPartOf: { "@id": ids.website },
  publisher: { "@id": ids.org },
  inLanguage: "en",
  ...extra,
});
