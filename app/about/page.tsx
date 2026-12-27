import Image from "next/image";
import Link from "next/link";
import { CallToAction } from "@/components/call-to-action";
import { GithubSection } from "@/components/github-section";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbs, pageMetadata, profilePage } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About the Full-Stack Developer",
  description: "Meet Prosperity Adedayo, a full-stack developer in Abuja, Nigeria, working remotely. Creator of Remitovate and Scryptura, and engineer on OYAOH.",
  path: "/about",
  image: "about",
});

const facts = [
  ["Experience", "Gain Infinity, since August 2025"],
  ["Education", "BSc Computer Science, Bingham University, 2027"],
  ["Front end", "TypeScript, React, Next.js, Tailwind CSS"],
  ["Back end", "Python, Django, Flask, PostgreSQL, MySQL"],
  ["Works", "Remotely, from Abuja, Nigeria (UTC+1)"],
];

const proof = [
  { title: "Work that gets finished", text: "Remitovate is live, with accounts, customers, invoices, PDFs and reminders. You can sign up today.", href: "/work/remitovate", link: "See Remitovate" },
  { title: "Money kept in view", text: "Remitovate shows what is paid, owed and late on one screen. EDMACK puts the order button beside the product.", href: "/work/edmack", link: "See EDMACK" },
  { title: "Customer data kept safe", text: "In Remitovate, ownership is checked in the code and again inside the database.", href: "/work/remitovate", link: "See how" },
  { title: "Someone your team can work with", text: "About a third of my GitHub activity in the last year was pull requests and code review.", href: "#github", link: "See the activity" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profilePage} />
      <JsonLd data={breadcrumbs([["About", "/about"]])} />
      <div className="page wrap">
        <h1>I build software that earns its keep.</h1>
      </div>

      <section>
        <div className="wrap bio">
          <Image
            src="/images/prosperity-adedayo.webp"
            width={820}
            height={1098}
            alt="Prosperity Adedayo, smiling, in a navy suit and open white shirt"
            priority
            sizes="(max-width: 800px) 380px, 40vw"
          />
          <div>
            <p>
              Software should make a business money, or stop it losing money. That is how I decide
              what to build, and what to leave out.
            </p>
            <p>
              I&apos;m Prosperity Adedayo, a full-stack developer. I built Remitovate, an invoicing product,
              from an empty folder to a live app: the design, the database and the code. I also
              created Scryptura, where students share study materials. On OYAOH I
              built across the front end and back end, alongside a senior backend engineer, a mobile
              developer and a product designer. With Gain Infinity I build websites for companies.
            </p>
            <p>
              I taught science and maths before I wrote software for a living. So you get decisions
              explained in words your whole team can follow, and nobody is left guessing.
            </p>
            <dl className="facts">
              {facts.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2 className="h2">What you get when you hire me</h2>
          <ul className="proof">
            {proof.map((item) => (
              <li key={item.title}>
                <b>{item.title}</b>
                <p>{item.text}</p>
                <Link href={item.href}>{item.link}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GithubSection />
      <CallToAction />
    </>
  );
}
