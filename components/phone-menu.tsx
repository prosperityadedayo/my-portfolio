"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type CSSProperties, type FocusEvent as ReactFocusEvent, type MouseEvent as ReactMouseEvent, type PointerEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { prefersCalm } from "@/lib/motion";

type Props = {
  projects: number;
  contributions: number;
  /** Contributions per week, oldest first */
  weeks: number[];
};

const CONTACT = 4;
const pages = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/#github", label: "GitHub" },
  { href: "/contact", label: "Contact" },
];

const isTextField = (target: EventTarget | null) =>
  target instanceof Element &&
  target.matches("textarea, select, input:not([type=radio]):not([type=checkbox]):not([type=range])");

/**
 * The menu on phones: a pill that opens into a hand of page cards.
 * Tap it, or press it, slide to a page and let go.
 */
export function PhoneMenu({ projects, contributions, weeks }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const [next, setNext] = useState<number | null>(null);
  const [atGithub, setAtGithub] = useState(false);
  const [typing, setTyping] = useState(false);

  const dock = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const hire = useRef<HTMLAnchorElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; y: number; id: number; moved: boolean } | null>(null);
  const skipClick = useRef(false);

  const current = atGithub ? 3 : pages.findIndex((page) => pathname.startsWith(page.href));
  const here = pages[current]?.label ?? "Menu";
  const notes = [`${projects} projects`, "What I build", "Who you hire", `${contributions} this year`];
  const tallest = Math.max(...weeks, 1);

  const show = () => {
    setSelected(Math.max(0, current));
    setOpen(true);
  };

  const go = (index: number) => {
    setSelected(index);
    setNext(index);
  };

  /** Which page is under this point? -1 when there is none. */
  const pageAt = (x: number, y: number) => {
    const button = hire.current!.getBoundingClientRect();
    if (x > button.left - 8 && y > button.top - 8) return CONTACT;
    return [...list.current!.children].findIndex((item) => {
      const box = item.getBoundingClientRect();
      return y >= box.top && y < box.bottom;
    });
  };

  const onPointerDown = (event: PointerEvent) => {
    const target = event.target as Element;
    skipClick.current = false;
    if (event.button !== 0 || !(target.closest(".tog") || (open && target.closest("ul")))) return;
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId, moved: false };
  };

  const onPointerMove = (event: PointerEvent) => {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    if (!start.moved) {
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) < 9) return;
      start.moved = true;
      dock.current!.setPointerCapture(event.pointerId);
      if (!open) show();
    }
    const index = pageAt(event.clientX, event.clientY);
    if (index < 0 || index === selected) return;
    navigator.vibrate?.(7);
    setSelected(index);
  };

  const onPointerUp = (event: PointerEvent) => {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    drag.current = null;
    if (!start.moved) return;
    skipClick.current = true;
    window.setTimeout(() => (skipClick.current = false), 60);
    const index = pageAt(event.clientX, event.clientY);
    if (index >= 0) go(index);
  };

  // The closed pill is as wide as its label, so measure it when the label changes.
  const fit = useCallback(() => {
    if (!dock.current || !toggle.current || !hire.current) return;
    const width = toggle.current.offsetWidth + hire.current.offsetWidth + 16;
    dock.current.style.setProperty("--in", `${Math.max(0, (dock.current.offsetWidth - width) / 2)}px`);
  }, []);

  useLayoutEffect(() => {
    if (!open) fit();
  }, [fit, here, open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 800) setOpen(false);
      fit();
    };
    const onFocusIn = (event: FocusEvent) => setTyping(isTextField(event.target));
    const onFocusOut = () => setTyping(false);
    document.fonts.ready.then(fit);
    window.addEventListener("resize", onResize);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [fit]);

  // A short pause lets the chosen card reach the front before the page changes.
  useEffect(() => {
    if (next === null) return;
    const timer = window.setTimeout(() => {
      setNext(null);
      setOpen(false);
      const section = next === 3 && document.getElementById("github");
      if (section) requestAnimationFrame(() => section.scrollIntoView());
      else router.push(pages[next].href);
    }, prefersCalm() ? 0 : 170);
    return () => window.clearTimeout(timer);
  }, [next, router]);

  // The pill names the GitHub section while it is on screen.
  useEffect(() => {
    const section = document.getElementById("github");
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setAtGithub(entry.isIntersecting), {
      rootMargin: "-50% 0px -50% 0px",
    });
    observer.observe(section);
    return () => {
      observer.disconnect();
      setAtGithub(false);
    };
  }, [pathname]);

  // While it is open, the page behind it can't be scrolled or focused.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("body > header, body > main, body > footer, .skip");
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    behind.forEach((element) => (element.inert = true));
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      behind.forEach((element) => (element.inert = false));
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const card = (index: number) => {
    const offset = index - selected;
    return { "--d": offset, "--a": Math.abs(offset), zIndex: 9 - Math.abs(offset) } as CSSProperties;
  };

  const link = (index: number) => ({
    href: pages[index].href,
    "aria-current": index === current ? ("page" as const) : undefined,
    onClick: (event: ReactMouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (!open && index === CONTACT) return;
      event.preventDefault();
      go(index);
    },
    onFocus: (event: ReactFocusEvent) => {
      if (open && event.target.matches(":focus-visible")) setSelected(index);
    },
    onPointerEnter: (event: PointerEvent) => {
      if (open && event.pointerType === "mouse") setSelected(index);
    },
  });

  return (
    <>
      <div className={`veil${open ? " on" : ""}`} onClick={() => setOpen(false)} />
      <div
        ref={dock}
        className={`dock${open ? " open" : ""}${typing ? " away" : ""}${selected === CONTACT ? " last" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        onClickCapture={(event) => {
          // Letting go after a slide is not a click.
          if (!skipClick.current) return;
          skipClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
        onDragStart={(event) => event.preventDefault()}
        onContextMenu={(event) => event.preventDefault()}
      >
        <div className="skin">
          <div className="hand" aria-hidden="true">
            <span className="c-work" style={card(0)}>
              <Image src="/images/rv-doc.webp" alt="" width={1600} height={1000} sizes="230px" />
              <Image className="m" src="/images/rv-m-list.webp" alt="" width={600} height={1298} sizes="70px" />
            </span>
            <span className="c-services" style={card(1)}>
              <Image src="/images/store.webp" alt="" width={1600} height={643} sizes="190px" />
              <Image src="/images/edmack.webp" alt="" width={1600} height={756} sizes="190px" />
            </span>
            <span className="c-about" style={card(2)} />
            <span className="c-github" style={card(3)}>
              {weeks.map((count, index) => (
                <i key={index} style={{ left: index * 17 + 5, height: Math.round(8 + (count / tallest) * 128) }} />
              ))}
            </span>
            <span className="c-contact" style={card(4)}>Tell me what you need built.</span>
          </div>
          <i className="mark" style={{ "--s": Math.min(selected, 3) } as CSSProperties} />
          <nav aria-label="Main, on phones">
            <ul id="phone-pages" ref={list}>
              {notes.map((note, index) => (
                <li key={note} className={index === selected ? "on" : undefined} style={{ "--n": index } as CSSProperties}>
                  <Link {...link(index)}>
                    <b>{pages[index].label}</b>
                    <small>{note}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="base">
            <button
              ref={toggle}
              type="button"
              className="tog"
              aria-expanded={open}
              aria-controls="phone-pages"
              aria-label={open ? "Close menu" : `Menu, you are on ${pages[current]?.label ?? "Home"}`}
              onClick={() => {
                if (open) setOpen(false);
                else show();
              }}
            >
              <i />
              {open ? "Close" : here}
            </button>
            <Link ref={hire} className="hire" {...link(CONTACT)}>Hire me</Link>
          </div>
        </div>
      </div>
    </>
  );
}
