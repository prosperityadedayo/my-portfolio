import Link from "next/link";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <h2>{site.name}</h2>
          <p>Freelance full-stack developer in Abuja, Nigeria, working remotely.</p>
          <p className="built">
            This site is part of my work. <Link href="/work/site">See how it&apos;s built</Link>
          </p>
        </div>
        <div>
          <h2>Work</h2>
          <ul className="two">
            {projects.map((p) => <li key={p.slug}><Link href={`/work/${p.slug}`}>{p.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {services.map((s) => <li key={s.id}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2>Pages</h2>
          <ul>
            <li><Link href="/work">All work</Link></li>
            <li><Link href="/services">All services</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2>Elsewhere</h2>
          <ul>
            <li><a href={site.github}>GitHub</a></li>
            <li><a href={site.linkedin}>LinkedIn</a></li>
            <li><a href={`mailto:${site.email}`}>Email</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
