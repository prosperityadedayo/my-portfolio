import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, images: string[] = []) => ({
    url: `${site.url}${path}`,
    lastModified: site.updated,
    images: images.map((src) => `${site.url}${src}`),
  });
  return [
    entry("/"),
    entry("/services"),
    ...services.map((service) => entry(`/services/${service.slug}`)),
    entry("/work"),
    ...projects.map((p) => entry(`/work/${p.slug}`, [p.image.src, ...(p.screens ?? []).map((s) => s.image.src)])),
    entry("/about", ["/images/prosperity-adedayo.webp"]),
    entry("/contact"),
  ];
}
