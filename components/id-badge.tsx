"use client";

import { useEffect, useRef } from "react";
import { prefersCalm } from "@/lib/motion";
import { site } from "@/lib/site";

const FRONT_LABEL = `ID card for ${site.name}, full-stack engineer. Select to flip it.`;
const BACK_LABEL = `Back of the ID card: ${site.email}, GitHub prosperityadedayo, remote, UTC+1. Select to flip it.`;

/** px, py hold the previous position: the gap between the two is the speed. */
type Joint = { x: number; y: number; px: number; py: number; give: number };

const JOINTS = 9; // points along the strap, including both ends
const STEP = 1 / 120; // seconds of physics per step
const GRAVITY = 2700;
const DRAG = 0.9925;

/**
 * Hangs the card from a strap using Verlet integration. joints[0] is fixed,
 * joints[JOINTS - 1] is the clip and joints[JOINTS] is the bottom of the card.
 * Returns a function that stops everything.
 */
function hangCard(box: HTMLElement, card: HTMLElement) {
  const straps = Array.from(box.querySelectorAll<SVGPathElement>(".strap"));
  const clip = box.querySelector<SVGGElement>(".clip")!;
  const shines = Array.from(card.querySelectorAll<HTMLElement>(".shine"));
  const calm = prefersCalm();

  let width = 0;
  let height = 0;
  let anchorX = 0;
  let anchorY = 0;
  let segment = 0;
  let joints: Joint[] = [];

  let turn = 0; // degrees around the strap
  let turnSpeed = 0;
  let facing = 0; // 0 for the front, plus 180 for every flip
  let tilt = 0; // a small lean towards the pointer
  let grab: { x: number; y: number; along: number; aside: number } | null = null;

  let frame = 0;
  let running = false;
  let previous = 0;
  let debt = 0;
  let quiet = 0;
  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
  };

  const measure = () => {
    width = card.offsetWidth;
    height = card.offsetHeight;
    const bounds = box.getBoundingClientRect();
    const heroTop = box.parentElement!.getBoundingClientRect().top;
    anchorX = bounds.width / 2;
    // On wide screens the strap comes from behind the header; on phones, from the hook.
    anchorY = window.innerWidth <= 800 ? -72 : heroTop - bounds.top - 24;
    segment = (14 - anchorY) / (JOINTS - 1);
  };

  const place = (joint: Joint, x: number, y: number) => {
    joint.x = joint.px = x;
    joint.y = joint.py = y;
  };
  const down = (i: number) => (i < JOINTS ? segment * i : segment * (JOINTS - 1) + height);

  const hangStill = () => {
    joints = Array.from({ length: JOINTS + 1 }, (_, i) => {
      const y = anchorY + down(i);
      return { x: anchorX, y, px: anchorX, py: y, give: i === 0 ? 0 : i < JOINTS - 1 ? 1 : 0.09 };
    });
  };

  const startEntrance = () => {
    if (window.innerWidth <= 800) {
      const angle = -0.95;
      joints.forEach((j, i) => i && place(j, anchorX + Math.sin(angle) * down(i), anchorY + Math.cos(angle) * down(i)));
      turn = -60;
      return;
    }
    joints.forEach((j, i) => {
      if (!i) return;
      const k = i / (JOINTS - 1);
      if (i < JOINTS) place(j, anchorX + Math.sin(k * 9) * 26 + k * 70, anchorY - k * (height + 70));
      else place(j, anchorX + 112, anchorY - 70);
    });
    turn = -150;
    turnSpeed = 120;
  };

  /** Pulls two joints back to their distance. A strap can go slack, a card cannot. */
  const connect = (a: Joint, b: Joint, distance: number, canSlack: boolean) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy) || 0.01;
    if (canSlack && length < distance) return;
    const pull = (length - distance) / length / (a.give + b.give);
    a.x += dx * pull * a.give;
    a.y += dy * pull * a.give;
    b.x -= dx * pull * b.give;
    b.y -= dy * pull * b.give;
  };

  const step = () => {
    const top = joints[JOINTS - 1];
    const bottom = joints[JOINTS];
    const before = top.x;

    for (const j of joints) {
      if (!j.give) continue;
      const vx = (j.x - j.px) * DRAG;
      const vy = (j.y - j.py) * DRAG;
      j.px = j.x;
      j.py = j.y;
      j.x += vx;
      j.y += vy + GRAVITY * STEP * STEP;
    }

    if (grab) {
      const ux = (bottom.x - top.x) / height;
      const uy = (bottom.y - top.y) / height;
      let { x, y } = grab;
      const reach = segment * (JOINTS - 1) + height * 1.05;
      const far = Math.hypot(x - anchorX, y - anchorY);
      if (far > reach) {
        x = anchorX + ((x - anchorX) * reach) / far;
        y = anchorY + ((y - anchorY) * reach) / far;
      }
      const t = grab.along;
      const dx = x - (top.x + (bottom.x - top.x) * t - uy * grab.aside);
      const dy = y - (top.y + (bottom.y - top.y) * t + ux * grab.aside);
      const strength = 0.22 / ((1 - t) ** 2 + t * t);
      top.x += dx * (1 - t) * strength;
      top.y += dy * (1 - t) * strength;
      bottom.x += dx * t * strength;
      bottom.y += dy * t * strength;
    }

    for (let n = 0; n < 26; n++) {
      for (let i = 0; i < JOINTS - 1; i++) connect(joints[i], joints[i + 1], segment, true);
      connect(top, bottom, height, false);
    }

    const speed = (top.x - before) / STEP;
    turnSpeed += ((facing + tilt - turn) * 26 - turnSpeed * 2.6 + speed * (grab ? 0.9 : 0.35)) * STEP;
    turn += turnSpeed * STEP;
  };

  const draw = () => {
    const top = joints[JOINTS - 1];
    const bottom = joints[JOINTS];
    const angle = (Math.atan2(top.x - bottom.x, bottom.y - top.y) * 180) / Math.PI;

    let path = `M${joints[0].x} ${joints[0].y}`;
    for (let i = 1; i < JOINTS - 1; i++) {
      const [a, b] = [joints[i], joints[i + 1]];
      path += `Q${a.x} ${a.y} ${(a.x + b.x) / 2} ${(a.y + b.y) / 2}`;
    }
    path += `L${top.x} ${top.y - 14}`;
    straps.forEach((s) => s.setAttribute("d", path));
    clip.setAttribute("transform", `translate(${top.x} ${top.y + 4}) rotate(${angle})`);

    card.style.transform = `translate(${top.x}px, ${top.y}px) perspective(1000px) rotateZ(${angle}deg) rotateY(${turn}deg)`;
    card.style.visibility = "visible";
    clip.style.visibility = "visible";
    const glare = `${Math.abs(turn % 180) * 1.4 + Math.abs(angle) * 1.3 - 4}% 0`;
    shines.forEach((s) => (s.style.backgroundPosition = glare));
  };

  const tick = (time: number) => {
    debt += Math.min(0.05, (time - previous) / 1000);
    previous = time;
    for (; debt >= STEP; debt -= STEP) step();
    draw();

    // Stop once the card has hung still for a moment, so an idle page costs nothing.
    const moving =
      joints.reduce((sum, j) => sum + Math.abs(j.x - j.px) + Math.abs(j.y - j.py), 0) +
      Math.abs(turnSpeed) * 0.02 +
      Math.abs(facing + tilt - turn) * 0.05;
    quiet = moving < 0.25 && !grab ? quiet + 1 : 0;
    if (quiet > 40) running = false;
    else frame = requestAnimationFrame(tick);
  };

  const wake = () => {
    quiet = 0;
    if (running) return;
    running = true;
    debt = 0;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  };

  // Until someone touches the card, it turns now and then to show that it can be handled.
  let touched = calm;
  let hints = 0;
  const hint = () => {
    if (touched || hints++ > 2) return;
    tilt = 48;
    joints[JOINTS].px -= 1.6;
    wake();
    later(() => {
      if (touched) return;
      tilt = 0;
      wake();
    }, 800);
    later(hint, 7000);
  };

  let moved = 0;
  let from = { x: 0, y: 0 };
  let wasDragged = false;
  const position = (e: PointerEvent) => {
    const bounds = box.getBoundingClientRect();
    return { x: e.clientX - bounds.left, y: e.clientY - bounds.top };
  };

  const onDown = (e: PointerEvent) => {
    if (e.button) return;
    touched = true;
    const at = position(e);
    const top = joints[JOINTS - 1];
    const ux = (joints[JOINTS].x - top.x) / height;
    const uy = (joints[JOINTS].y - top.y) / height;
    const rx = at.x - top.x;
    const ry = at.y - top.y;
    grab = { ...at, along: Math.max(0, Math.min(1, (rx * ux + ry * uy) / height)), aside: ry * ux - rx * uy };
    moved = 0;
    from = at;
    card.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    const at = position(e);
    if (grab) {
      moved = Math.max(moved, Math.hypot(at.x - from.x, at.y - from.y));
      if (moved > 5) {
        grab.x = at.x;
        grab.y = at.y;
        card.classList.add("held");
      }
      tilt = 0;
      wake();
    } else if (e.pointerType === "mouse" && !calm) {
      touched = true;
      tilt = Math.max(-1, Math.min(1, (at.x - joints[JOINTS - 1].x) / (width / 2))) * 16;
      wake();
    }
  };
  const onUp = () => {
    if (!grab) return;
    wasDragged = moved > 5;
    grab = null;
    card.classList.remove("held");
    wake();
  };
  const onLeave = () => {
    tilt = 0;
    wake();
  };
  const onClick = (e: MouseEvent) => {
    const endOfDrag = wasDragged && e.detail > 0; // detail is 0 for the keyboard
    wasDragged = false;
    if (endOfDrag) return;
    facing += 180;
    card.setAttribute("aria-label", (facing / 180) % 2 ? BACK_LABEL : FRONT_LABEL);
    if (calm) {
      turn = facing;
      draw();
    } else {
      turnSpeed += 260;
      wake();
    }
  };

  measure();
  hangStill();
  if (!calm) startEntrance();
  draw();

  const inView = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      inView.disconnect();
      wake();
      later(hint, 4000);
    },
    { threshold: 0.25 },
  );
  if (!calm) inView.observe(box);

  let lastWidth = box.offsetWidth;
  const resized = new ResizeObserver(() => {
    if (box.offsetWidth === lastWidth) return;
    lastWidth = box.offsetWidth;
    measure();
    hangStill();
    turn = facing;
    draw();
  });
  resized.observe(box);

  card.addEventListener("pointerdown", onDown);
  card.addEventListener("pointermove", onMove);
  card.addEventListener("pointerup", onUp);
  card.addEventListener("pointercancel", onUp);
  card.addEventListener("pointerleave", onLeave);
  card.addEventListener("click", onClick);

  return () => {
    cancelAnimationFrame(frame);
    timers.forEach((id) => window.clearTimeout(id));
    inView.disconnect();
    resized.disconnect();
    card.removeEventListener("pointerdown", onDown);
    card.removeEventListener("pointermove", onMove);
    card.removeEventListener("pointerup", onUp);
    card.removeEventListener("pointercancel", onUp);
    card.removeEventListener("pointerleave", onLeave);
    card.removeEventListener("click", onClick);
  };
}

export function IdBadge() {
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLButtonElement>(null);

  useEffect(() => (box.current && card.current ? hangCard(box.current, card.current) : undefined), []);

  const [mailbox, domain] = site.email.split("@");

  return (
    <div className="hang" ref={box}>
      <i className="hook" />
      <svg aria-hidden fill="none">
        <path className="strap" stroke="#0b3bff" strokeWidth="20" strokeLinejoin="round" />
        <path className="strap" stroke="#062bc9" strokeWidth="1.5" transform="translate(-8 0)" />
        <path className="strap" stroke="#062bc9" strokeWidth="1.5" transform="translate(8 0)" />
        <g className="clip">
          <rect x="-13" y="-20" width="26" height="13" rx="3" fill="#8f97a8" />
          <rect x="-13" y="-20" width="26" height="4" rx="2" fill="#c9cfdb" />
          <path d="M-6-7V8a6 6 0 0 0 12 0V-7" stroke="#8f97a8" strokeWidth="3.5" />
        </g>
      </svg>
      <button className="badge" ref={card} aria-label={FRONT_LABEL} type="button">
        {[-3, -1, 1, 3].map((z) => <span className="edge" key={z} style={{ transform: `translateZ(${z}px)` }} />)}
        <span className="fr">
          <i className="slot" />
          <i className="ph" />
          <b>{site.name}</b>
          <small>{site.role}</small>
          <i className="shine" />
        </span>
        <span className="bk">
          <i className="slot" />
          <b>Let&apos;s build something.</b>
          <em>{mailbox}<wbr />@{domain}</em>
          <em>github.com/<wbr />prosperityadedayo</em>
          <em>Remote, UTC+1</em>
          <i className="shine" />
        </span>
      </button>
    </div>
  );
}
