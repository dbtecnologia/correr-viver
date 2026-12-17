import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site-config";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: `${siteConfig.name} — ${siteConfig.descriptor}`,
  description: "Assessoria esportiva de corrida em Taubaté e online, com orientação profissional, planejamento e acompanhamento.",
  url: siteConfig.domain,
  telephone: siteConfig.phone,
  image: `${siteConfig.domain}/gallery/team-running.jpeg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Taubaté",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  areaServed: ["Taubaté", "Vale do Paraíba", "Brasil"],
  sameAs: [siteConfig.instagram, siteConfig.coachInstagram],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: siteConfig.phone,
    contactType: "customer service",
    availableLanguage: "Portuguese",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://assessoriacorrerviver.com.br"),
  title: "Correr Viver | Assessoria Esportiva em Taubaté",
  description: "Orientação profissional para correr com saúde, propósito e evolução em Taubaté e online.",
  keywords: ["assessoria de corrida em Taubaté", "grupo de corrida em Taubaté", "corrida para iniciantes em Taubaté", "Correr Viver"],
  alternates: { canonical: "/" },
  authors: [{ name: siteConfig.responsible }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  openGraph: {
    title: "Correr é viver | Correr Viver",
    description: "Seu ritmo. Seu objetivo. Sua evolução.",
    type: "website",
    locale: "pt_BR",
    url: "https://assessoriacorrerviver.com.br",
    siteName: siteConfig.name,
    images: [{ url: "/gallery/team-running.jpeg", width: 1440, height: 1080, alt: "Equipe Correr Viver correndo em Taubaté" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Correr é viver | Correr Viver",
    description: "Assessoria esportiva em Taubaté e online.",
    images: ["/gallery/team-running.jpeg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /></head><body>{children}</body></html>;
}
