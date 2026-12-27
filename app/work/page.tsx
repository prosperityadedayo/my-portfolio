import { CallToAction } from "@/components/call-to-action";
import { JsonLd } from "@/components/json-ld";
import { WorkBrowser } from "@/components/work-browser";
import { projects } from "@/lib/projects";
import { breadcrumbs, itemList, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Web Development Projects",
  description: "Nine projects by Prosperity Adedayo and the teams he works with: invoicing, events, education and AI products, websites and business systems.",
  path: "/work",
  image: "work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Work", "/work"]])} />
      <JsonLd data={itemList("Projects by Prosperity Adedayo", projects.map((p) => ({ name: p.name, path: `/work/${p.slug}` })))} />
      <div className="page wrap">
        <h1>Web development projects</h1>
        <p className="lead">
          Products, client websites and business systems, with what each one does and what I built.
        </p>
      </div>
      <section>
        <div className="wrap">
          <WorkBrowser />
        </div>
      </section>
      <CallToAction />
    </>
  );
}
