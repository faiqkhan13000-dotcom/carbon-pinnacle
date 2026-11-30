import type { Metadata } from "next";
import HomepageView from "@/components/HomepageView";

export const metadata: Metadata = {
  title: "Audit-Ready Carbon Reporting for UK Commercial Success | Carbon Pinnacle Group",
  description:
    "Win high-value UK government tenders with compliant PPN 006 Carbon Reduction Plans and satisfy SECR reporting obligations — delivered by experienced UK carbon consultants in 5–10 business days.",
  keywords: [
    "carbon reporting UK",
    "PPN 006 carbon reduction plan",
    "SECR reporting support",
    "business carbon footprint",
    "Scope 3 emissions assessment",
    "embodied carbon reporting",
    "Life Cycle Assessment LCA UK",
    "UK carbon consultancy",
    "government tender carbon plan",
  ],
  openGraph: {
    title: "Audit-Ready Carbon Reporting for UK Commercial Success | Carbon Pinnacle Group",
    description:
      "Win high-value UK government tenders with compliant PPN 006 Carbon Reduction Plans and satisfy SECR reporting obligations — delivered by experienced UK carbon consultants.",
    type: "website",
    locale: "en_GB",
    siteName: "Carbon Pinnacle Group",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Carbon Pinnacle Group",
    description:
      "Specialist UK carbon reporting consultancy delivering PPN 006 Carbon Reduction Plans, SECR reporting support, Scope 1–3 carbon footprints, embodied carbon reporting, and Life Cycle Assessments.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "12 St James's Square, Mayfair",
      addressLocality: "London",
      postalCode: "SW1Y 4RB",
      addressCountry: "GB",
    },
    telephone: "+44 20 7123 4567",
    email: "info@carbonpinnacle.co.uk",
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Carbon Consultancy Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Business Carbon Footprint Assessment",
            description: "Baseline Scope 1, 2, and key Scope 3 greenhouse gas accounting aligned to GHG Protocol.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Carbon Reduction Plan",
            description: "Actionable decarbonisation roadmap and emissions reduction milestones.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "PPN 006 Carbon Reduction Plan",
            description: "Conforming Carbon Reduction Plans for UK public procurement tenders over £5m.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Scope 3 Emissions Assessment",
            description: "Quantification of upstream and downstream value-chain indirect emissions.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SECR Reporting Support",
            description: "Directors' report disclosures and energy intensity ratios under Companies Act 2006.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Embodied Carbon Reporting",
            description: "Whole-life and upfront embodied carbon assessments for built assets.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Life Cycle Assessment (LCA)",
            description: "Product and process environmental evaluations aligned to ISO 14040/44 standards.",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="top">
        <HomepageView />
      </main>
    </>
  );
}
