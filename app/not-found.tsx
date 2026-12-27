import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <div className="page wrap">
        <h1>This page is not here.</h1>
        <p className="lead">The link may be old, or the address may be misspelt.</p>
        <div className="acts">
          <Link className="btn" href="/work">See all projects</Link>
          <Link className="btn line" href="/">Go to the home page</Link>
        </div>
      </div>
    </section>
  );
}
