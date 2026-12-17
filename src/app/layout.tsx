import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site-config";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SportsActivityLocation",
      "@id": `${siteConfig.domain}/#organization`,
      name: `${siteConfig.name} — ${siteConfig.descriptor}`,
      description: "Assessoria de corrida em Taubaté para iniciantes, grupos, performance e acompanhamento online.",
      url: siteConfig.domain,
      telephone: siteConfig.phone,
      image: `${siteConfig.domain}/gallery/team-running.jpeg`,
      address: { "@type": "PostalAddress", addressLocality: "Taubaté", addressRegion: "SP", addressCountry: "BR" },
      areaServed: ["Taubaté", "Vale do Paraíba", "Brasil"],
      sameAs: [siteConfig.instagram, siteConfig.coachInstagram],
      contactPoint: { "@type": "ContactPoint", telephone: siteConfig.phone, contactType: "customer service", availableLanguage: "Portuguese" },
      makesOffer: siteConfig.services.map((service) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.title, description: service.description } })),
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.domain}/#website`,
      url: siteConfig.domain,
      name: siteConfig.name,
      inLanguage: "pt-BR",
      publisher: { "@id": `${siteConfig.domain}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: siteConfig.faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://assessoriacorrerviver.com.br"),
  title: "Assessoria de Corrida em Taubaté | Correr Viver",
  description: "Assessoria de corrida em Taubaté para iniciantes, grupos e performance. Treinos presenciais e acompanhamento online com João Carlos Elisiário.",
  keywords: ["assessoria de corrida em Taubaté", "assessoria esportiva Taubaté", "grupo de corrida Taubaté", "corrida para iniciantes Taubaté", "treino de corrida online", "Correr Viver"],
  alternates: { canonical: "/" },
  authors: [{ name: siteConfig.responsible }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  openGraph: {
    title: "Assessoria de Corrida em Taubaté | Correr Viver",
    description: "Treinos presenciais em Taubaté e acompanhamento online para correr com orientação, constância e evolução.",
    type: "website",
    locale: "pt_BR",
    url: "https://assessoriacorrerviver.com.br",
    siteName: siteConfig.name,
    images: [{ url: "/gallery/team-running.jpeg", width: 1440, height: 1080, alt: "Equipe Correr Viver correndo em Taubaté" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Assessoria de Corrida em Taubaté | Correr Viver",
    description: "Treinos presenciais em Taubaté e acompanhamento online.",
    images: ["/gallery/team-running.jpeg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /></head><body>{children}</body></html>;
}
