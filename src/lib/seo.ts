import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Location } from "@/content/locations";
import type { Doctor } from "@/content/doctors";
import type { Treatment } from "@/content/treatments";
import type { Programme } from "@/content/programmes";
import type { Service } from "@/content/service-directory";

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description,
  path,
  image = "/images/og-ayulanka.jpg",
  type = "website",
  noIndex = false,
}: MetadataInput): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.legalName,
      locale: "en_LK",
      type,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}

export const organizationId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalOrganization", "Hospital"],
    "@id": organizationId,
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    logo: absoluteUrl("/icon.png"),
    image: absoluteUrl("/images/og-ayulanka.jpg"),
    description: site.shortDescription,
    foundingDate: String(site.founded),
    telephone: site.phoneDisplay,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    sameAs: [site.social.facebook, site.social.instagram],
    medicalSpecialty: "Ayurvedic Medicine",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phoneDisplay,
        contactType: "customer service",
        areaServed: "LK",
        availableLanguage: ["English", "Sinhala"],
      },
    ],
    founder: {
      "@type": "Person",
      name: "Dr. Chamila Nishadari",
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.legalName,
    description: site.shortDescription,
    inLanguage: "en",
    publisher: { "@id": organizationId },
  };
}

export function locationSchema(location: Location) {
  return {
    "@context": "https://schema.org",
    "@type": location.type === "Hospital" ? "Hospital" : "MedicalClinic",
    "@id": absoluteUrl(`/locations/${location.slug}#clinic`),
    name: location.name,
    url: absoluteUrl(`/locations/${location.slug}`),
    image: absoluteUrl(location.image),
    description: location.summary,
    telephone: location.phone,
    email: location.email,
    medicalSpecialty: "Ayurvedic Medicine",
    parentOrganization: { "@id": organizationId },
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address[0],
      addressLocality: location.address[1],
      addressCountry: "LK",
    },
    hasMap: location.mapUrl,
  };
}

export function physicianSchema(doctor: Doctor, locationSlugs: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": absoluteUrl(`/doctors/${doctor.slug}#physician`),
    name: doctor.name,
    url: absoluteUrl(`/doctors/${doctor.slug}`),
    image: absoluteUrl(doctor.image),
    description: doctor.bio[0],
    medicalSpecialty: "Ayurvedic Medicine",
    jobTitle: doctor.role,
    worksFor: { "@id": organizationId },
    workLocation: locationSlugs.map((slug) => ({
      "@id": absoluteUrl(`/locations/${slug}#clinic`),
    })),
  };
}

export function treatmentSchema(treatment: Treatment) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalTherapy",
    "@id": absoluteUrl(`/treatments/${treatment.slug}#therapy`),
    name: treatment.name,
    url: absoluteUrl(`/treatments/${treatment.slug}`),
    description: treatment.summary,
    image: absoluteUrl(treatment.image),
    medicineSystem: "Ayurvedic",
    relevantSpecialty: "Ayurvedic Medicine",
    preparation: treatment.whatToExpect.join(" "),
    followup: "A written home plan and follow-up guidance are provided.",
    contraindication: treatment.safety.join(" "),
  };
}

export function programmeSchema(programme: Programme) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`/programmes/${programme.slug}#service`),
    name: programme.name,
    url: absoluteUrl(`/programmes/${programme.slug}`),
    description: programme.summary,
    image: absoluteUrl(programme.image),
    serviceType: "Ayurvedic wellness programme",
    provider: { "@id": organizationId },
    areaServed: {
      "@type": "Country",
      name: "Sri Lanka",
    },
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`/services/${service.slug}#service`),
    name: service.name,
    url: absoluteUrl(`/services/${service.slug}`),
    description: service.summary,
    image: absoluteUrl(service.heroImage),
    provider: { "@id": organizationId },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}
