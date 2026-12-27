"use client";

import { useEffect, useRef, useState } from "react";
import { github } from "@/lib/github";
import { prefersCalm } from "@/lib/motion";

type Point = [number, number];

// One entry per activity level, 0 to 4.
const TOP = ["#2f59ff", "#7f98ff", "#aebeff", "#d8e0ff", "#ffffff"];
const FRONT = ["#1c48f2", "#5470ea", "#7a90ee", "#a3b4f5", "#c4d0fb"];
const SIDE = ["#0c33d6", "#3a55d0", "#5a71d6", "#7f93e0", "#9fb0ea"];
const HEIGHT = [0.16, 1.5, 3, 4.7, 6.6];

const PITCH = 0.62;
const HALF = 0.42; // half the width of a block
const RISE_MS = 1700;

const days = Array.from(github.days, Number);
const weeks = Math.ceil(days.length / 7);

/** Draws the contribution calendar as blocks. Returns a function that removes it. */
function drawSkyline(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const narrow = window.innerWidth < 800;
  const limit = narrow ? 1.1 : 0.58;
  let yaw = narrow ? -0.72 : -0.24;
  let grown = prefersCalm() ? 1 : 0;
  let frame = 0;
  let started = 0;
  let drag: { x: number; yaw: number } | null = null;

  const blocks = days.map((level, n) => {
    const week = Math.floor(n / 7);
    return { level, week, x: week - (weeks - 1) / 2, z: (n % 7) - 3 };
  });

  const draw = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    const sinPitch = Math.sin(PITCH);
    const cosPitch = Math.cos(PITCH);
    const across = weeks * Math.abs(cos) + 7 * Math.abs(sin) + 0.5;
    const deep = (weeks * Math.abs(sin) + 7 * Math.abs(cos)) * sinPitch + 5.2;
    const scale = Math.min((width - 4) / across, (height - 8) / deep);

    const project = (x: number, z: number, y: number): Point => [
      width / 2 + (x * cos - z * sin) * scale,
      height / 2 + 2.3 * scale + (x * sin + z * cos) * sinPitch * scale - y * cosPitch * scale,
    ];
    const face = (points: Point[], colour: string) => {
      ctx.fillStyle = colour;
      ctx.beginPath();
      points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
      ctx.closePath();
      ctx.fill();
    };

    // Furthest blocks first, so nearer ones cover them.
    blocks.sort((a, b) => a.x * sin + a.z * cos - (b.x * sin + b.z * cos));
    const side = sin > 0 ? HALF : -HALF;

    for (const { level, week, x, z } of blocks) {
      const wave = Math.max(0, Math.min(1, grown * 2.4 - (week / weeks) * 1.4));
      const y = HEIGHT[0] + (HEIGHT[level] - HEIGHT[0]) * (1 - (1 - wave) ** 3);
      const [l, r, b, f] = [x - HALF, x + HALF, z - HALF, z + HALF];
      const s = x + side;
      face([project(s, b, 0), project(s, f, 0), project(s, f, y), project(s, b, y)], SIDE[level]);
      face([project(l, f, 0), project(r, f, 0), project(r, f, y), project(l, f, y)], FRONT[level]);
      face([project(l, b, y), project(r, b, y), project(r, f, y), project(l, f, y)], TOP[level]);
    }
  };

  const redraw = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  };
  const rise = (time: number) => {
    started ||= time;
    grown = Math.min(1, (time - started) / RISE_MS);
    draw();
    if (grown < 1) frame = requestAnimationFrame(rise);
  };

  const onDown = (e: PointerEvent) => {
    drag = { x: e.clientX, yaw };
    canvas.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!drag) return;
    grown = 1;
    yaw = Math.max(-limit, Math.min(limit, drag.yaw - (e.clientX - drag.x) * 0.0035));
    redraw();
  };
  const onUp = () => {
    drag = null;
  };

  const inView = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      inView.disconnect();
      if (grown < 1) frame = requestAnimationFrame(rise);
    },
    { threshold: 0.35 },
  );
  const resized = new ResizeObserver(draw);

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  inView.observe(canvas);
  resized.observe(canvas);

  return () => {
    cancelAnimationFrame(frame);
    inView.disconnect();
    resized.disconnect();
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
  };
}

export function Skyline() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState<"Skyline" | "Calendar">("Skyline");
  const flat = view === "Calendar";
  const label = `${github.total} contributions in the last year, busiest from ${github.busiest}.`;

  useEffect(() => (flat || !canvas.current ? undefined : drawSkyline(canvas.current)), [flat]);

  return (
    <>
      {flat ? (
        <>
          <div className="cal" role="img" aria-label={`GitHub contribution calendar. ${label}`}>
            {days.map((level, i) => <i className={`l${level}`} key={i} />)}
          </div>
          <div className="mon" aria-hidden><span>{github.from}</span><span>{github.to}</span></div>
        </>
      ) : (
        <canvas ref={canvas} className="sky" role="img" aria-label={`GitHub contributions drawn as a skyline of blocks. ${label}`} />
      )}
      <div className="viewbar">
        <p>{flat ? "Brighter squares are busier days." : "Taller blocks are busier days. Drag to turn it."}</p>
        <div className="chips" role="group" aria-label="Calendar view">
          {(["Skyline", "Calendar"] as const).map((v) => (
            <button key={v} aria-pressed={v === view} onClick={() => setView(v)}>{v}</button>
          ))}
        </div>
      </div>
    </>
  );
}
