import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { services } from "@/config/services";
import { site } from "@/config/site";
import { about } from "@/config/about";
import { LandingHero } from "@/components/sections/landing/LandingHero";
import { FounderBand } from "@/components/sections/landing/FounderBand";
import { Pillars } from "@/components/sections/landing/Pillars";
import { Systems } from "@/components/sections/landing/Systems";
import { SelectedWork } from "@/components/sections/landing/SelectedWork";
import { Partner } from "@/components/sections/landing/Partner";
import { Trust } from "@/components/sections/landing/Trust";
import { ClosingCta } from "@/components/sections/landing/ClosingCta";
import { CompanyFaq } from "@/components/sections/home/CompanyFaq";

export const revalidate = 600;

export const metadata: Metadata = pageMeta({
  title: `${site.name} | Private AI Models, Agents & Platforms for the Enterprise`,
  description: site.description,
  path: "/",
  image: "/og/home.jpg",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": ["Organization", "ProfessionalService"],
            "@id": `${site.url}/#org`,
            name: site.name,
            alternateName: ["Zaiphr", "zaiphrlabs.com", "zaiphr.in"],
            url: site.url,
            logo: `${site.url}/icon-512.png`,
            image: `${site.url}/og/home.jpg`,
            description: site.description,
            slogan: site.slogan,
            foundingDate: "2026",
            email: site.email,
            telephone: site.phone.replace(/\s/g, ""),
            areaServed: "Worldwide",
            knowsAbout: ["Custom model training", "LLM fine-tuning", "Private AI deployment", "Retrieval-augmented generation", "Enterprise search", "AI voice agents", "Conversational AI", "Agentic AI", "Workflow automation", "AI-native product engineering", "E-commerce platforms", "Brand strategy", "Naming", "Growth marketing"],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Services",
              itemListElement: services.map((x) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: x.title, description: x.summary, url: `${site.url}/services/${x.slug}` },
              })),
            },
            founder: {
              "@type": "Person",
              name: about.founder.name,
              jobTitle: about.founder.role,
              image: `${site.url}${about.founder.photo}`,
              sameAs: [about.founder.linkedin],
            },
            sameAs: site.socials.map((x) => x.href),
            contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, telephone: site.phone.replace(/\s/g, ""), availableLanguage: ["English"] },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            name: site.name,
            alternateName: ["Zaiphr", "zaiphrlabs.com", "zaiphr.in"],
            description: site.description,
            url: site.url,
            publisher: { "@id": `${site.url}/#org` },
            inLanguage: "en",
          },
        ]}
      />
      <LandingHero />
      <FounderBand />
      <Pillars />
      <Systems />
      <SelectedWork />
      <Partner />
      <Trust />
      <div className="theme-light">
        <CompanyFaq />
      </div>
      <ClosingCta />
    </>
  );
}
