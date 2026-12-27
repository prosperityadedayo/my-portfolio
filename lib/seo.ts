import type { Metadata } from "next";
import type { Project } from "./projects";
import type { Service } from "./services";
import { site } from "./site";

type Page = {
  /** Without the name. The layout adds "| Prosperity Adedayo". */
  title: string;
  description: string;
  /** Starts with a slash */
  path: string;
  /** File name in public/images/og, without .jpg */
  image: string;
  /** Use the title exactly as written */
  absolute?: boolean;
};

/** Search title, description, official address and sharing preview for one page. */
export function pageMetadata({ title, description, path, image, absolute }: Page): Metadata {
  const shared = absolute ? title : `${title} | ${site.name}`;
  const picture = { url: `/images/og/${image}.jpg`, width: 1200, height: 630, alt: shared };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: shared, description, url: path, siteName: site.name, locale: "en", type: "website", images: [picture] },
    twitter: { card: "summary_large_image", title: shared, description, images: [picture] },
  };
}

/* Structured data. It tells search engines who the site is about and how its pages relate. */

const url = (path: string) => `${site.url}${path}`;
const PERSON = url("/#person");
const WEBSITE = url("/#website");

/** On every page: the person and the site's name. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE,
      name: site.name,
      alternateName: site.otherName,
      url: url("/"),
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": PERSON },
    },
    {
      "@type": "Person",
      "@id": PERSON,
      name: site.name,
      alternateName: site.otherName,
      givenName: "Prosperity",
      familyName: "Adedayo",
      url: url("/"),
      image: url("/images/prosperity-adedayo.webp"),
      jobTitle: "Full-stack developer",
      description: site.description,
      email: `mailto:${site.email}`,
      homeLocation: { "@type": "City", name: "Abuja", containedInPlace: { "@type": "Country", name: "Nigeria" } },
      worksFor: { "@type": "Organization", name: "Gain Infinity" },
      affiliation: { "@type": "CollegeOrUniversity", name: "Bingham University" },
      knowsAbout: [
        "Web development", "Web applications", "Business management systems",
        "TypeScript", "React", "Next.js", "Python", "Django", "Flask", "PostgreSQL", "MySQL",
      ],
      sameAs: site.profiles,
    },
  ],
};

export const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: url("/about"),
  name: `About ${site.name}`,
  dateModified: site.updated,
  isPartOf: { "@id": WEBSITE },
  mainEntity: { "@id": PERSON, "@type": "Person", name: site.name, url: url("/"), sameAs: site.profiles },
};

/** The trail Google can show in place of the address, such as Work > Remitovate. */
export const breadcrumbs = (trail: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: ([["Home", "/"], ...trail] as [string, string][]).map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: url(path),
  })),
});

export const itemList = (name: string, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, url: url(item.path) })),
});

export const serviceData = (service: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.heading,
  serviceType: service.name,
  description: service.seo.description,
  url: url(`/services/${service.slug}`),
  provider: { "@id": PERSON, "@type": "Person", name: site.name },
  areaServed: "Worldwide",
});

/** Team work names Prosperity as a contributor, never as the only creator. */
export const projectData = (project: Project) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: project.name,
  description: project.lead,
  genre: project.type,
  url: url(`/work/${project.slug}`),
  image: url(project.image.src),
  [project.team ? "contributor" : "creator"]: { "@id": PERSON, "@type": "Person", name: site.name },
  ...(project.link || project.code ? { sameAs: [project.link?.href, project.code].filter(Boolean) } : {}),
});
