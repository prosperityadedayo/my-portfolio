"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { prefersCalm } from "@/lib/motion";
import { mustGetProject } from "@/lib/projects";
import { services } from "@/lib/services";

const cards = services.map((service) => ({ service, related: service.related.map(mustGetProject) }));

/** Four services beside a stage of real screens that turns to match the one in focus. */
export function ServicesPreview() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  // Shows each service once when the section comes into view, then stops.
  useEffect(() => {
    const element = stage.current;
    if (!element || touched || prefersCalm()) return;
    let timer = 0;
    let turns = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || timer) return;
        observer.disconnect();
        timer = window.setInterval(() => {
          turns += 1;
          setActive(turns % cards.length);
          if (turns === cards.length) window.clearInterval(timer);
        }, 2200);
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [touched]);

  const focus = (index: number) => {
    setTouched(true);
    setActive(index);
  };

  return (
    <section>
      <div className="wrap split">
        <div>
          <h2 className="h2">What I can build for you</h2>
          <p className="lead">Four ways to bring money in, or stop it leaking out.</p>
          <div className="fan" ref={stage} style={{ background: cards[active].related[0].tint }} onPointerEnter={() => setTouched(true)}>
            {cards.map(({ service, related }, i) => (
              <Link href={`/services/${service.slug}`} key={service.id} className={i === active ? "on" : undefined} tabIndex={-1} aria-hidden>
                {related.map((p) => <Image {...p.image} alt="" key={p.slug} sizes="360px" />)}
                <span>{related.map((p) => p.name).join(" and ")}</span>
              </Link>
            ))}
          </div>
        </div>
        <ul className="svc">
          {cards.map(({ service, related }, i) => (
            <li key={service.id} className={i === active ? "on" : undefined} onPointerEnter={() => focus(i)}>
              <Link href={`/services/${service.slug}`} onFocus={() => focus(i)}>
                <b>{service.name}</b>
                <span>{service.short}</span>
                <Image className="th" {...related[0].image} alt="" sizes="84px" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
