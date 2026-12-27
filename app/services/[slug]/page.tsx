import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallToAction } from "@/components/call-to-action";
import { JsonLd } from "@/components/json-ld";
import { mustGetProject } from "@/lib/projects";
import { breadcrumbs, pageMetadata, serviceData } from "@/lib/seo";
import { getService, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? pageMetadata({ ...service.seo, path: `/services/${service.slug}`, image: service.slug }) : {};
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const others = services.filter((other) => other !== service);

  return (
    <div className="case">
      <JsonLd data={serviceData(service)} />
      <JsonLd data={breadcrumbs([["Services", "/services"], [service.heading, `/services/${service.slug}`]])} />

      <div className="page wrap">
        <Link className="back" href="/services">All services</Link>
        <div className="split">
          <h1 className="long">{service.heading}</h1>
          <div>
            <p className="lead">{service.intro}</p>
            <div className="acts">
              <Link className="btn" href={`/contact?type=${encodeURIComponent(service.name)}`}>Start a project</Link>
              <a className="btn line" href="#examples">See examples</a>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="wrap split">
          <h2 className="h2">{service.signs.title}</h2>
          <ul className="plain big">
            {service.signs.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2 className="h2">What you get</h2>
          <ul className="list">
            {service.parts.map((part) => <li key={part.title}><b>{part.title}</b>{part.text}</li>)}
          </ul>
        </div>
      </section>

      <section id="examples">
        <div className="wrap">
          <h2 className="h2">Where I have done it</h2>
          <ul className="seen">
            {service.evidence.map(([slug, text]) => {
              const project = mustGetProject(slug);
              return (
                <li key={slug}>
                  <Link href={`/work/${slug}`}>
                    <span className="shot" style={{ background: project.tint }}>
                      <Image {...project.image} alt={`${project.name}, ${project.type.toLowerCase()}`} sizes="(max-width: 800px) 80vw, 420px" />
                    </span>
                    <b>{project.name}</b>
                    <p>{text}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <h2 className="h2">Good questions to ask first</h2>
          <div>
            {service.questions.map(([question, answer], i) => (
              <details key={question} open={i === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
            <p className="also">
              Also see <Link href="/services#process">how a project runs</Link>
              {others.map((other, i) => (
                <span key={other.id}>
                  {i === others.length - 1 ? " and " : ", "}
                  <Link href={`/services/${other.slug}`}>{other.heading.toLowerCase()}</Link>
                </span>
              ))}.
            </p>
          </div>
        </div>
      </section>

      <CallToAction />
    </div>
  );
}
