import Image from "next/image";
import Link from "next/link";
import { AskQuestion } from "@/components/ask-question";
import { CallToAction } from "@/components/call-to-action";
import { Globe } from "@/components/globe";
import { JsonLd } from "@/components/json-ld";
import { mustGetProject } from "@/lib/projects";
import { breadcrumbs, itemList, pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Web Development Services",
  description: "Websites, web applications, custom business systems and improvements to existing products. See what each includes and how a project runs.",
  path: "/services",
  image: "services",
});

const steps = [
  ["Discovery", "We talk about the goal, the people who will use it and what exists today.", "You get a written summary."],
  ["Scope", "Features, exclusions, milestones and price are set out before any code.", "You get a document to approve."],
  ["Build", "Work arrives in milestones on a private link.", "You get something to click each time."],
  ["Testing", "We check it against the scope, on real devices.", "You get a list of what was checked."],
  ["Handover", "Launch, accounts and code move to you, with notes.", "You get full access."],
];

const questions = [
  ["How will we communicate?", "In writing by default, so decisions are easy to find later, with calls when a conversation is quicker. I work at UTC+1, which covers the UK and European day and US East Coast mornings."],
  ["Who will be doing the work?", "I will. If a project needs another specialist, that is agreed with you before it starts."],
  ["How do contracts and payment work?", "Scope, milestones, ownership and payment terms are agreed in writing before work begins."],
  ["What happens after launch?", "The proposal states what is covered after launch. Continued maintenance or new features can be arranged separately."],
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Services", "/services"]])} />
      <JsonLd data={itemList("Web development services", services.map((s) => ({ name: s.heading, path: `/services/${s.slug}` })))} />
      <div className="page wrap">
        <h1>Web development services</h1>
        <p className="lead">Four ways I help a business make money, or stop losing it.</p>
      </div>

      <section>
        <div className="wrap">
          {services.map((service) => (
            <div className="offer" id={service.id} key={service.id}>
              <div><h2><Link href={`/services/${service.slug}`}>{service.name}</Link></h2><p>{service.text}</p></div>
              <div>
                <ul className="plain">
                  {service.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="rel">
                  {service.related.map(mustGetProject).map((project) => (
                    <Link href={`/work/${project.slug}`} key={project.slug}>
                      <Image {...project.image} alt="" sizes="76px" />
                      {project.name}
                    </Link>
                  ))}
                </div>
                <div className="acts">
                  <Link className="btn sm" href={`/services/${service.slug}`}>
                    What&apos;s included<span className="vh"> in {service.heading.toLowerCase()}</span>
                  </Link>
                  <Link className="btn line sm" href={`/contact?type=${encodeURIComponent(service.name)}`}>
                    Ask about {service.name.toLowerCase()}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="process">
        <div className="wrap">
          <h2 className="h2">How a project runs</h2>
          <ol className="steps">
            {steps.map(([title, text, result]) => (
              <li key={title}><b>{title}</b>{text}<em>{result}</em></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="remote">
        <div className="wrap split">
          <div>
            <h2 className="h2">Working together remotely</h2>
            <Globe />
          </div>
          <div>
            {questions.map(([question, answer], i) => (
              <details key={question} open={i === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
            <AskQuestion />
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
