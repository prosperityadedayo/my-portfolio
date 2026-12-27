"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

export function CopyEmail({ small = false }: { small?: boolean }) {
  const [label, setLabel] = useState("Copy my email");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setLabel("Email copied");
    } catch {
      // Clipboard access can be blocked, so show the address instead.
      setLabel(site.email);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLabel("Copy my email"), 2400);
  };

  return (
    <button type="button" className={`btn line${small ? " sm" : ""}`} onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
