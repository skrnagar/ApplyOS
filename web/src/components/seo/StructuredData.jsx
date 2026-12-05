import {
  getBreadcrumbJsonLd,
  getFaqPageJsonLd,
  getOrganizationJsonLd,
  getResumeCheckerJsonLd,
  getServiceJsonLd,
  getSoftwareApplicationJsonLd,
  getWebSiteJsonLd,
} from "@/utils/seo";

/** JSON-LD in document head (Organization + WebSite + SoftwareApplication + route-specific schemas). */
export default function StructuredData({ pathname = "/" }) {
  const graphs = [getOrganizationJsonLd(), getWebSiteJsonLd(), getSoftwareApplicationJsonLd()];

  if (pathname === "/" || pathname === "") {
    graphs.push(getServiceJsonLd(), getFaqPageJsonLd());
  } else if (pathname === "/pricing") {
    graphs.push(getServiceJsonLd());
  } else if (pathname === "/resume-checker") {
    graphs.push(getResumeCheckerJsonLd());
  }

  const breadcrumb = getBreadcrumbJsonLd(pathname);
  if (breadcrumb) {
    graphs.push(breadcrumb);
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graphs,
        }),
      }}
    />
  );
}
