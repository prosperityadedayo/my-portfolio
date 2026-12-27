"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/lib/projects";
import { ProjectGrid } from "./project-grid";

const groups = ["All", ...Array.from(new Set(projects.map((p) => p.group)))];
const inGroup = (group: string) => projects.filter((p) => group === "All" || p.group === group);

export function WorkBrowser() {
  const [group, setGroup] = useState("All");
  const [view, setView] = useState<"Grid" | "List">("Grid");
  const shown = inGroup(group);

  return (
    <>
      <div className="bar">
        <div className="chips" role="group" aria-label="Filter projects">
          {groups.map((g) => (
            <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)}>
              {g} {inGroup(g).length}
            </button>
          ))}
        </div>
        <div className="chips view" role="group" aria-label="Layout">
          {(["Grid", "List"] as const).map((v) => (
            <button key={v} aria-pressed={v === view} onClick={() => setView(v)}>{v}</button>
          ))}
        </div>
      </div>
      <p className="vh" aria-live="polite">{shown.length} projects shown</p>

      {view === "Grid" ? (
        <ProjectGrid projects={shown} />
      ) : (
        <ul className="rows">
          {shown.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`}>
                <Image {...p.image} alt="" sizes="112px" />
                <b>{p.name}</b>
                <span>{p.type}</span>
                <span className="st">{p.status}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
