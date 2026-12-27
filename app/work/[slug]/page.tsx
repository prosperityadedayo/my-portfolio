import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Screens } from "@/components/screens";
import { getProject, projects } from "@/lib/projects";
import { breadcrumbs, pageMetadata, projectData } from "@/lib/seo";
import { services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? pageMetadata({ ...project.seo, path: `/work/${project.slug}`, image: project.slug }) : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const service = services.find((s) => s.evidence.some(([slug]) => slug === project.slug));
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <div className="case">
      <JsonLd data={projectData(project)} />
      <JsonLd data={breadcrumbs([["Work", "/work"], [project.name, `/work/${project.slug}`]])} />
      <div className="page wrap">
        <Link className="back" href="/work">All work</Link>
        <div className="split">
          <h1>{project.name}</h1>
          <p className="lead">{project.lead}</p>
        </div>
      </div>

      <div className="wrap">
        <div className="stage" style={{ background: project.tint }}>
          <Image className="d" {...project.image} alt={`${project.name}: ${project.summary}`} priority sizes="(max-width: 1488px) 92vw, 1360px" />
          {project.phone && (
            <Image className="m" {...project.phone} alt={`${project.name} on a phone`} priority sizes="218px" />
          )}
        </div>
      </div>

      <section>
        <div className="wrap split">
          <div>
            <dl className="facts">
              <div><dt>Type</dt><dd>{project.type}</dd></div>
              <div><dt>My role</dt><dd>{project.role}</dd></div>
              <div><dt>Status</dt><dd>{project.status}</dd></div>
              <div><dt>Built with</dt><dd>{project.stack}</dd></div>
            </dl>
            {(project.link || project.code) && (
              <div className="acts">
                {project.link && <a className="btn" href={project.link.href}>{project.link.label}</a>}
                {project.code && <a className="btn line" href={project.code}>View the code</a>}
              </div>
            )}
          </div>
          <div>
            <h2 className="h3">What I did</h2>
            <ul className="plain">
              {project.did.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {service && (
              <p className="also">
                Need something like this? See <Link href={`/services/${service.slug}`}>{service.heading.toLowerCase()}</Link>.
              </p>
            )}
          </div>
        </div>
      </section>

      {project.problem && project.answer && (
        <section>
          <div className="wrap duo">
            <div><h2>{project.problem.title}</h2><p>{project.problem.text}</p></div>
            <div><h2>{project.answer.title}</h2><p>{project.answer.text}</p></div>
          </div>
        </section>
      )}

      {project.quote && (
        <section>
          <div className="wrap">
            <figure className="say">
              <blockquote>{project.quote}</blockquote>
              <figcaption>Prosperity, on the design</figcaption>
            </figure>
          </div>
        </section>
      )}

      {project.screens && <Screens project={project} />}

      {project.features && (
        <section>
          <div className="wrap">
            <h2 className="h2">{project.featuresTitle}</h2>
            <ul className="list">
              {project.features.map((f) => <li key={f.title}><b>{f.title}</b>{f.text}</li>)}
            </ul>
          </div>
        </section>
      )}

      <section>
        <div className="wrap">
          <Link className="nextp" href={`/work/${next.slug}`}>
            <div><span>Next project</span><b>{next.name}</b></div>
            <Image {...next.image} alt="" sizes="300px" />
          </Link>
        </div>
      </section>
    </div>
  );
}
