import { siteConfig } from "@/data/site.config";

/**
 * Semua data terstruktur (JSON-LD) dirangkai di sini dari config, supaya
 * halaman dan metadata tidak pernah menyebut alamat/nomor yang berbeda.
 */

/** URL produksi tanpa garis miring di akhir. */
export function siteUrl(): string {
  return siteConfig.seo.url.replace(/\/+$/, "");
}

export function absoluteUrl(path = "/"): string {
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Nomor WA dalam format internasional tanpa plus, untuk schema.org. */
function internationalPhone(): string {
  const digits = siteConfig.brand.whatsapp.replace(/\D/g, "");
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `+${normalized}`;
}

function sameAs(): string[] {
  return [siteConfig.brand.instagram, siteConfig.brand.tiktok].filter(
    (item): item is string => Boolean(item),
  );
}

/**
 * Organisasi pendidikan lokal: nama, alamat, kontak, jam buka, dan daftar
 * program sebagai penawaran. Tipe `EducationalOrganization` sekaligus
 * turunan `LocalBusiness` di schema.org.
 */
export function organizationSchema() {
  const { brand, programs, seo } = siteConfig;
  const parts = brand.addressParts;

  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${siteUrl()}/#organisasi`,
    name: brand.name,
    description: seo.description,
    url: siteUrl(),
    telephone: internationalPhone(),
    image: absoluteUrl("/opengraph-image"),
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.address,
      ...(parts
        ? {
            addressLocality: parts.locality,
            addressRegion: parts.region,
            postalCode: parts.postalCode,
            addressCountry: parts.country ?? "ID",
          }
        : {}),
    },
    ...(brand.openingHours
      ? { openingHours: brand.openingHours }
      : {}),
    ...(sameAs().length ? { sameAs: sameAs() } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Program kursus",
      itemListElement: programs.map((program) => ({
        "@type": "Offer",
        name: program.name,
        description: program.forWho,
        price: program.pricePerWeek,
        priceCurrency: "IDR",
        category: "Kursus bahasa Inggris",
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl()}/#situs`,
    name: siteConfig.brand.name,
    url: siteUrl(),
    inLanguage: "id-ID",
    publisher: { "@id": `${siteUrl()}/#organisasi` },
  };
}

/**
 * FAQPage dari daftar tanya-jawab di config. Membantu mesin pencari
 * menampilkan pertanyaan yang sama dengan yang ada di halaman.
 */
export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function structuredData(): unknown[] {
  return [organizationSchema(), websiteSchema(), faqSchema()];
}
