import { FAQ_ITEMS } from "@/config/faq";
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_SUBTITLE,
  SITE_KEYWORDS,
  SITE_DESCRIPTION,
  SITE_URL,
  DEFAULT_OG_IMAGE,
  TWITTER_HANDLE,
  SITE_LOCALE,
  CONTACT_EMAIL,
} from "@/config/site";

/** Public marketing routes included in sitemap.xml */
export const SITEMAP_PATHS = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/resume-checker", changefreq: "weekly", priority: "0.95" },
  { path: "/pricing", changefreq: "weekly", priority: "0.9" },
  { path: "/tools", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/account/signup", changefreq: "monthly", priority: "0.7" },
  { path: "/account/signin", changefreq: "monthly", priority: "0.4" },
];

const PAGE_META = {
  "/": {
    title: `${SITE_NAME} — ${SITE_TAGLINE.trim()} | We Apply to Jobs For You`,
    description: SITE_DESCRIPTION,
    keywords: SITE_KEYWORDS,
  },
  "/pricing": {
    title: "Job Application Service Pricing & Plans ($100–$349/mo)",
    description:
      "Start applying fast with HireOrbital plans: 250–1,200+ tailored applications/month, dedicated assistant, ATS resume rewrite, LinkedIn makeover, and mock interviews.",
    keywords:
      "job application service pricing, reverse recruiter cost, AI job apply plans, HireOrbital pricing, resume writing and application service",
  },
  "/resume-checker": {
    title: "Free ATS Resume Checker — Instant Score & Fixes",
    description:
      "Upload your PDF or DOCX resume for a free instant ATS score in seconds. Fix formatting, keyword gaps, and parsing errors before applying on LinkedIn or company portals.",
    keywords:
      "free ATS resume checker, ATS score check online, resume parser test, ATS compatibility score, LinkedIn resume checker",
  },
  "/tools": {
    title: "Free Career Tools, ATS Guides & Resume Checklists",
    description:
      "Free ATS resume checker, LinkedIn headline formulas, and STAR interview prep guides from HireOrbital. Upgrade your job search fast — no login required.",
    keywords:
      "free resume checklist, LinkedIn headline formulas, STAR interview prep, ATS hygiene tips, job search tools",
  },
  "/contact": {
    title: "Talk to a Job Search Expert — Launch Your Pipeline",
    description:
      "Ready to get more interviews? Contact HireOrbital to map your target roles, timeline, and dedicated assistant plan — fast onboarding and daily progress updates.",
    keywords:
      "contact HireOrbital, job search consultation, career assistant support, HireOrbital support",
  },
  "/resume-checker/results": {
    title: "ATS Resume Report",
    description:
      "Your HireOrbital ATS analysis with score breakdown, passed checks, warnings, and actionable fixes.",
  },
  "/account/signin": {
    title: "Sign In to Your Workspace",
    description:
      "Sign in to your HireOrbital workspace to track job applications, recruiter outreach, and interview progress.",
  },
  "/account/signup": {
    title: "Start Free — Launch Your Job Search Pipeline",
    description:
      "Create your free HireOrbital account in seconds. Upload your resume, set target roles, and let a dedicated assistant apply to top companies for you.",
    keywords:
      "HireOrbital sign up, start job search pipeline, free job application tracker",
  },
};

const BREADCRUMB_LABELS = {
  "/pricing": "Pricing",
  "/resume-checker": "Free ATS Resume Checker",
  "/tools": "Career Tools",
  "/contact": "Contact",
  "/account/signup": "Create Account",
};

const NOINDEX_PREFIXES = [
  "/admin",
  "/dashboard",
  "/api",
  "/resume-checker/results",
  "/account/logout",
  "/account/forgot-password",
  "/account/reset-password",
  "/account/auth",
  "/errors",
  "/__create",
];

function normalizePath(pathname) {
  if (!pathname || pathname === "") return "/";
  const base = pathname.split("?")[0].split("#")[0];
  if (base.length > 1 && base.endsWith("/")) return base.slice(0, -1);
  return base;
}

function shouldNoindex(pathname) {
  const path = normalizePath(pathname);
  return NOINDEX_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

function absoluteUrl(path) {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${p}`;
}

/**
 * Build React Router `meta()` descriptors for a page.
 */
export function buildMeta({
  title,
  description,
  keywords,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
}) {
  const canonical = absoluteUrl(path);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const robots = noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  const tags = [
    { title: fullTitle },
    { name: "description", content: description },
    { name: "robots", content: robots },
    { name: "googlebot", content: robots },
    { name: "theme-color", content: "#059669" },
    { name: "author", content: SITE_NAME },
    { tagName: "link", rel: "canonical", href: canonical },
    { property: "og:type", content: type },
    { property: "og:url", content: canonical },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: `${SITE_NAME} — Done-For-You Job Application Service` },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: SITE_LOCALE },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: TWITTER_HANDLE },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: `${SITE_NAME} — Done-For-You Job Application Service` },
  ];

  if (keywords && !noindex) {
    tags.splice(2, 0, { name: "keywords", content: keywords });
  }

  return tags;
}

/** Path-based meta for the app layout (marketing + auth pages). */
export function metaForPath(pathname) {
  const path = normalizePath(pathname);
  const noindex = shouldNoindex(path);

  if (noindex) {
    return buildMeta({
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
      path,
      noindex: true,
    });
  }

  const page = PAGE_META[path];
  if (page) {
    return buildMeta({
      title: page.title,
      description: page.description,
      keywords: page.keywords,
      path,
    });
  }

  return buildMeta({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    path,
  });
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/favicon-512.png`,
      width: 512,
      height: 512,
    },
    email: CONTACT_EMAIL,
    slogan: SITE_SUBTITLE,
    description: SITE_DESCRIPTION,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        url: `${SITE_URL}/contact`,
        availableLanguage: ["English"],
      },
    ],
    sameAs: [],
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en-US",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function getFaqPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function getSoftwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    featureList: [
      "Tailored job applications by dedicated assistants",
      "ATS resume rewrite and optimization",
      "LinkedIn profile makeover",
      "Recruiter cold outreach",
      "Daily application tracking dashboard",
    ],
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: "100",
      highPrice: "349",
      offerCount: "4",
    },
  };
}

export function getServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "HireOrbital Done-For-You Job Application Service",
    serviceType: "Job search and application management",
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    description: SITE_DESCRIPTION,
    areaServed: ["US", "Worldwide"],
    url: `${SITE_URL}/pricing`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "HireOrbital Plans",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Basic",
          description: "250 applications/month, 1 dedicated assistant, resume & ATS alignment, LinkedIn optimization.",
          price: "149",
          priceCurrency: "USD",
          url: `${SITE_URL}/pricing`,
        },
        {
          "@type": "Offer",
          name: "Standard",
          description: "350 applications/month, 1 dedicated assistant, 50 cold outreach emails/month, full resume review, LinkedIn makeover.",
          price: "199",
          priceCurrency: "USD",
          url: `${SITE_URL}/pricing`,
        },
        {
          "@type": "Offer",
          name: "Best Value",
          description: "800 applications/month, 2 dedicated assistants, 200 cold outreach emails/month, custom variants, 2 mock interviews.",
          price: "299",
          priceCurrency: "USD",
          url: `${SITE_URL}/pricing`,
        },
        {
          "@type": "Offer",
          name: "Ultimate",
          description: "1,200+ applications/month, 3 dedicated assistants, 500 cold outreach emails/month, priority strategy, 5 mock interviews.",
          price: "349",
          priceCurrency: "USD",
          url: `${SITE_URL}/pricing`,
        },
      ],
    },
  };
}

export function getResumeCheckerJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "HireOrbital Free ATS Resume Checker",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    url: `${SITE_URL}/resume-checker`,
    description:
      "Instant free ATS resume compatibility checker for PDF, DOC, and DOCX files with actionable formatting and keyword fixes.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

export function getBreadcrumbJsonLd(pathname) {
  const path = normalizePath(pathname);
  const label = BREADCRUMB_LABELS[path];
  if (!label) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: absoluteUrl(path),
      },
    ],
  };
}

export function buildSitemapXml() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = SITEMAP_PATHS.map(
    ({ path, changefreq, priority }) => `  <url>
    <loc>${absoluteUrl(path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  ).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
