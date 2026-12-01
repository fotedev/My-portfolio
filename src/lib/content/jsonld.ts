import type { Locale } from "@/lib/i18n/routing";
import { localeUrl } from "@/lib/seo";

/**
 * JSON-LD builders (docs/SEO-I18N.md §8) — serialized facts only, all
 * cross-checked against docs/CONTENT-EVIDENCE.md. Nothing unverified.
 */

/** Verbatim program names as printed on the certificate PDFs (bilingual print
 * where the PDF carries both languages; Proton AR is fresh wording — its PDF is
 * English-only, same precedent as the OMP AR seed wording). */
const CERT_NAME_EN = "1 MILLION PROMPTERS";
const CERT_NAME_AR = "مليون خيّر لأوامر الذكاء الاصطناعي";
const CERT_PROOF_URL = "https://dub.ai/omp";
const PROTON_CERT_NAME_EN = "Proton Localization Community — Volunteer Translation Excellence";
const PROTON_CERT_NAME_AR = "مجتمع Proton للترجمة — تقدير الترجمة التطوعية";
const PROTON_CERT_PROOF_URL =
  "https://volunteer-certificates.app.crowdin.net/c/d95016d9-ae7e-41e7-b361-b465d5849e82";

export function personJsonLd(opts: { sameAs: string[]; locale: Locale }): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ahmed Aboalayoun",
    alternateName: "fotedev",
    url: localeUrl(opts.locale),
    jobTitle: "Full-Stack AI Engineer",
    knowsLanguage: ["en", "ar"],
    sameAs: opts.sameAs,
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: opts.locale === "ar" ? CERT_NAME_AR : CERT_NAME_EN,
        url: CERT_PROOF_URL,
        credentialCategory: "certification",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: opts.locale === "ar" ? PROTON_CERT_NAME_AR : PROTON_CERT_NAME_EN,
        url: PROTON_CERT_PROOF_URL,
        credentialCategory: "certification",
      },
    ],
  };
}

export function professionalServiceJsonLd(opts: {
  description: string;
  email: string;
  locale: Locale;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "fotedev",
    url: localeUrl(opts.locale),
    description: opts.description,
    email: opts.email,
    areaServed: ["Egypt", "Gulf states", "International"],
    knowsLanguage: ["en", "ar"],
    founder: { "@type": "Person", name: "Ahmed Aboalayoun" },
  };
}

/** Structural page metadata — carries only the page's own title/description
 * and the canonical localized URL; no content facts. Used on routes without
 * entity data (privacy, projects index, services index; M6 SEO audit). */
export function webPageJsonLd(opts: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: localeUrl(opts.locale, opts.path),
    name: opts.title,
    description: opts.description,
    inLanguage: opts.locale,
    isPartOf: { "@type": "WebSite", name: "fotedev", url: localeUrl(opts.locale) },
  };
}

/** Breadcrumb trail for nested pages — structural navigation only. */
export function breadcrumbJsonLd(opts: {
  locale: Locale;
  items: Array<{ name: string; path: string }>;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: opts.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: localeUrl(opts.locale, item.path),
    })),
  };
}
