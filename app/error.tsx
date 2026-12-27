"use client";

import { site } from "@/lib/site";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section>
      <div className="page wrap">
        <h1>This page did not load.</h1>
        <p className="lead">
          Try again. If it keeps happening, email me at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <div className="acts">
          <button className="btn" onClick={reset}>Try again</button>
        </div>
      </div>
    </section>
  );
}
