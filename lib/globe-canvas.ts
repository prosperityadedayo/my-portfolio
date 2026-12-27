import type { City } from "./cities";
import { LAND } from "./land";
import { prefersCalm } from "./motion";

type Vector = [number, number, number];

const RAD = Math.PI / 180;
const HOME = { lat: 9.06, lon: 7.49 }; // Abuja
const SPACING = 2.6; // degrees between dots, as LAND was drawn
const FILL = 0.86; // how much of the canvas the globe takes up

const toVector = (lat: number, lon: number): Vector => [
  Math.cos(lat * RAD) * Math.cos(lon * RAD),
  Math.cos(lat * RAD) * Math.sin(lon * RAD),
  Math.sin(lat * RAD),
];
const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const angleBetween = (a: Vector, b: Vector) => Math.acos(Math.max(-1, Math.min(1, dot(a, b))));

function landDots() {
  const bytes = atob(LAND);
  const dots: Vector[] = [];
  let bit = 0;
  for (let lat = -56; lat <= 80; lat += SPACING) {
    const count = Math.round((360 * Math.cos(lat * RAD)) / SPACING);
    for (let i = 0; i < count; i++, bit++) {
      if ((bytes.charCodeAt(bit >> 3) >> (7 - (bit % 8))) & 1) {
        dots.push(toVector(lat, -180 + (i * 360) / count));
      }
    }
  }
  return dots;
}

/** Where the sun is overhead now. Good to about a degree. */
function sunPosition(now: Date) {
  const hours = now.getUTCHours() + now.getUTCMinutes() / 60;
  const day = (now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 0)) / 86_400_000;
  return toVector(-23.44 * Math.cos(((2 * Math.PI) / 365) * (day + 10)), (12 - hours) * 15);
}

/** Draws the globe and handles turning it. `onPick` gets the latitude and longitude of a tap. */
export function createGlobe(canvas: HTMLCanvasElement, first: City, onPick: (lat: number, lon: number) => void) {
  const context = canvas.getContext("2d");
  if (!context) return { show: () => {}, destroy: () => {} };
  const ctx = context;

  const calm = prefersCalm();
  const font = `500 15px ${getComputedStyle(document.body).fontFamily}`;
  const dots = landDots();
  const home = toVector(HOME.lat, HOME.lon);

  let city = first;
  let lon = -60;
  let tilt = 24;
  let targetLon = 0;
  let targetTilt = 24;
  let phase = 0;
  let frame = 0;
  let visible = false;
  let drag: { x: number; lon: number } | null = null;

  const radius = () => (Math.min(canvas.clientWidth, canvas.clientHeight) / 2) * FILL;

  const draw = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)];
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const r = radius();
    const [cx, cy] = [width / 2, height / 2];
    const [cosLon, sinLon] = [Math.cos(lon * RAD), Math.sin(lon * RAD)];
    const [cosTilt, sinTilt] = [Math.cos(tilt * RAD), Math.sin(tilt * RAD)];
    // Screen x, screen y, and depth. Positive depth faces the visitor.
    const project = ([x, y, z]: Vector): Vector => {
      const forward = x * cosLon + y * sinLon;
      const right = -x * sinLon + y * cosLon;
      return [cx + right * r, cy - (z * cosTilt - forward * sinTilt) * r, forward * cosTilt + z * sinTilt];
    };
    const circle = (x: number, y: number, size: number, colour: string | CanvasGradient) => {
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    };

    const shade = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
    shade.addColorStop(0, "#fff");
    shade.addColorStop(1, "#e4e8f1");
    circle(cx, cy, r, shade);

    const sun = sunPosition(new Date());
    const size = Math.max(1.15, r / 118);
    for (const point of dots) {
      const [x, y, depth] = project(point);
      if (depth < 0.02) continue;
      ctx.globalAlpha = 0.35 + 0.65 * depth;
      circle(x, y, size, dot(point, sun) > -0.05 ? "#0b3bff" : "#9aa3b8");
    }
    ctx.globalAlpha = 1;

    // The shortest path between the two places, lifted off the surface.
    const there = toVector(city.lat, city.lon);
    const apart = Math.max(0.001, angleBetween(home, there));
    const along = (t: number) => {
      const a = Math.sin((1 - t) * apart) / Math.sin(apart);
      const b = Math.sin(t * apart) / Math.sin(apart);
      const lift = 1 + Math.sin(t * Math.PI) * Math.min(0.13, apart * 0.12);
      return project([0, 1, 2].map((i) => (home[i] * a + there[i] * b) * lift) as Vector);
    };
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#000";
    ctx.beginPath();
    let drawing = false;
    for (let i = 0; i <= 48; i++) {
      const [x, y, depth] = along(i / 48);
      if (depth < 0) {
        drawing = false;
        continue;
      }
      if (drawing) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      drawing = true;
    }
    ctx.stroke();
    if (!calm) {
      const [x, y, depth] = along(0.5 - 0.5 * Math.cos(phase));
      if (depth > 0) circle(x, y, 5, "#000");
    }

    const mark = (place: Vector, name: string, labelRight: boolean, offsetY: number) => {
      const [x, y, depth] = project(place);
      if (depth < 0.05) return;
      circle(x, y, 8, "#fff");
      circle(x, y, 5, "#000");
      ctx.font = font;
      const textWidth = ctx.measureText(name).width;
      const left = labelRight ? x + 13 : x - textWidth - 25;
      ctx.beginPath();
      ctx.rect(left, y + offsetY - 12, textWidth + 14, 24);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.fillText(name, left + 7, y + offsetY + 5);
    };
    const cityIsRight = project(there)[0] > project(home)[0];
    mark(home, "Me", !cityIsRight, 12);
    if (apart > 0.03) mark(there, city.name, cityIsRight, -12);
  };

  const loop = () => {
    if (!visible) return;
    if (!drag) {
      const shortest = ((((targetLon - lon + 540) % 360) + 360) % 360) - 180;
      lon += shortest * 0.05;
      tilt += (targetTilt - tilt) * 0.05;
    }
    phase += 0.018;
    draw();
    frame = requestAnimationFrame(loop);
  };

  /** Turns the globe so both places are in view. */
  const show = (next: City) => {
    city = next;
    const there = toVector(city.lat, city.lon);
    const middle = home.map((v, i) => v + there[i]) as Vector;
    const length = Math.hypot(...middle) || 1;
    targetLon = Math.atan2(middle[1], middle[0]) / RAD;
    targetTilt = (Math.asin(middle[2] / length) / RAD) * 0.8;
    if (calm) {
      lon = targetLon;
      tilt = targetTilt;
    }
    draw();
  };

  const pick = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    const r = radius();
    const right = (event.clientX - bounds.left - bounds.width / 2) / r;
    const up = -(event.clientY - bounds.top - bounds.height / 2) / r;
    const rest = 1 - right * right - up * up;
    if (rest < 0) return; // outside the globe
    const forward = Math.sqrt(rest);
    const z = up * Math.cos(tilt * RAD) + forward * Math.sin(tilt * RAD);
    const flat = forward * Math.cos(tilt * RAD) - up * Math.sin(tilt * RAD);
    const x = flat * Math.cos(lon * RAD) - right * Math.sin(lon * RAD);
    const y = flat * Math.sin(lon * RAD) + right * Math.cos(lon * RAD);
    onPick(Math.asin(z) / RAD, Math.atan2(y, x) / RAD);
  };

  const onDown = (e: PointerEvent) => {
    drag = { x: e.clientX, lon };
    canvas.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!drag) return;
    lon = targetLon = drag.lon - (e.clientX - drag.x) * 0.35;
    if (calm) draw();
  };
  const onUp = (e: PointerEvent) => {
    if (drag && Math.abs(e.clientX - drag.x) < 5) pick(e);
    drag = null;
  };
  const onCancel = () => {
    drag = null;
  };

  // Only animates while on screen.
  const inView = new IntersectionObserver(([entry]) => {
    const wasVisible = visible;
    visible = entry.isIntersecting;
    if (visible && !wasVisible) loop();
  });
  if (!calm) inView.observe(canvas);
  const resized = new ResizeObserver(draw);
  resized.observe(canvas);

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onCancel);
  show(first);

  return {
    show,
    destroy: () => {
      visible = false;
      cancelAnimationFrame(frame);
      inView.disconnect();
      resized.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
    },
  };
}

/** The nearest city to a point, with a slight preference for larger ones. */
export function nearestCity(cities: City[], lat: number, lon: number) {
  const point = toVector(lat, lon);
  let best: City | undefined;
  let bestScore = 0.25; // ignore taps in open ocean
  cities.forEach((city, rank) => {
    const score = angleBetween(point, toVector(city.lat, city.lon)) + rank * 1.2e-5;
    if (score < bestScore) {
      bestScore = score;
      best = city;
    }
  });
  return best;
}
