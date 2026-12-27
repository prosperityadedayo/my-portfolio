import Link from "next/link";
import { CopyEmail } from "./copy-email";

export function CallToAction() {
  return (
    <section className="ask">
      <div className="wrap">
        <h2>Have something to build?</h2>
        <p>Tell me the goal. I&apos;ll tell you what it takes to build it.</p>
        <div className="acts">
          <Link className="btn" href="/contact">Start a project</Link>
          <CopyEmail />
        </div>
      </div>
    </section>
  );
}
