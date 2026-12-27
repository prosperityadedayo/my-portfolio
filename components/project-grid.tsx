"use client";

import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import type { Project } from "@/lib/projects";

/** Passes the pointer position to CSS, which leans the screens towards it. */
function lean(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  const style = event.currentTarget.style;
  style.setProperty("--x", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(2));
  style.setProperty("--y", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(2));
  style.setProperty("--on", "1");
}

function settle(event: PointerEvent<HTMLElement>) {
  for (const name of ["--x", "--y", "--on"]) event.currentTarget.style.removeProperty(name);
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid">
      {projects.map((project) => (
        <Link className="tile" href={`/work/${project.slug}`} key={project.slug}>
          <div className="pic" style={{ background: project.tint }} onPointerMove={lean} onPointerLeave={settle}>
            <Image className="d" {...project.image} alt={`${project.name}: ${project.summary}`} sizes="(max-width: 800px) 78vw, 560px" />
            {project.phone && <Image className="m" {...project.phone} alt="" sizes="(max-width: 800px) 20vw, 140px" />}
          </div>
          <div className="cap">
            <b>{project.name}</b>
            <span className="st">{project.status}</span>
            <span className="what">{project.summary}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
