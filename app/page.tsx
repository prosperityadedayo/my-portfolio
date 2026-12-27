import Link from "next/link";
import { CallToAction } from "@/components/call-to-action";
import { CopyEmail } from "@/components/copy-email";
import { GithubSection } from "@/components/github-section";
import { IdBadge } from "@/components/id-badge";
import { ProjectGrid } from "@/components/project-grid";
import { ServicesPreview } from "@/components/services-preview";
import { projects } from "@/lib/projects";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <div className="hero wrap" id="hero">
        <div>
          <h1>I help businesses make money, or stop losing it.</h1>
          <p>
            I&apos;m Prosperity Adedayo, a freelance full-stack developer. I build websites that win
            customers, products people pay for, and systems that stop work slipping through the cracks.
          </p>
          <div className="acts">
            <Link className="btn" href="/work">See all {projects.length} projects</Link>
            <CopyEmail />
          </div>
        </div>
        <IdBadge />
      </div>

      <section aria-labelledby="selected-work">
        <div className="wrap">
          <h2 className="vh" id="selected-work">Selected work</h2>
          <ProjectGrid projects={projects.slice(0, 4)} />
          <div className="more">
            <p>
              There are {projects.length - 4} more, including an AI hiring tool, a hotel system and
              an online store.
            </p>
            <Link className="btn line" href="/work">See all {projects.length} projects</Link>
          </div>
        </div>
      </section>

      <ServicesPreview />
      <GithubSection />
      <CallToAction />
    </>
  );
}
