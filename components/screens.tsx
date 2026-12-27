"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Project } from "@/lib/projects";

/** A project's screens. Selecting one opens it larger. */
export function Screens({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const screens = project.screens ?? [];
  const [current, setCurrent] = useState(0);
  const open = screens[current];

  return (
    <section>
      <div className="wrap">
        <h2 className="h2">A closer look</h2>
        <div className="shots">
          {screens.map((screen, i) => (
            <figure key={screen.title}>
              <button
                aria-label={`Enlarge: ${screen.title}`}
                onClick={() => {
                  setCurrent(i);
                  dialog.current?.showModal();
                }}
              >
                <Image {...screen.image} alt={`${project.name}: ${screen.title}`} sizes="(max-width: 800px) 86vw, 580px" />
              </button>
              <figcaption><b>{screen.title}</b>{screen.text}</figcaption>
            </figure>
          ))}
        </div>
        <p className="small">{project.screensNote} Select a screen to enlarge it.</p>
      </div>
      <dialog
        ref={dialog}
        className="zoom"
        aria-label="Enlarged screen"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <form method="dialog"><button>Close</button></form>
        {open && <Image {...open.image} alt={`${project.name}: ${open.title}`} sizes="96vw" />}
      </dialog>
    </section>
  );
}
