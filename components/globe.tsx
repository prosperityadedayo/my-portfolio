"use client";

import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { type City, cityForVisitor, clock, hoursFromUtc, loadCities, LONDON, searchCities } from "@/lib/cities";
import { createGlobe, nearestCity } from "@/lib/globe-canvas";

const MY_ZONE = "Africa/Lagos";
const label = (city: City) => `${city.name}, ${city.country}`;

const asTime = (hours: number) => {
  const h = ((hours % 24) + 24) % 24;
  return `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
};

function compareDays(city: City) {
  const ahead = hoursFromUtc(city.zone) - hoursFromUtc(MY_ZONE);
  if (!ahead) return `${city.name} and I are on the same time.`;
  return `A 09:00 to 17:00 day in ${city.name} is ${asTime(9 - ahead)} to ${asTime(17 - ahead)} for me.`;
}

export function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const globe = useRef<ReturnType<typeof createGlobe>>(undefined);
  const typing = useRef(false);

  const [city, setCity] = useState(LONDON);
  const [now, setNow] = useState<Date>(); // set after loading, so server and browser agree
  const [text, setText] = useState(label(LONDON));
  const [matches, setMatches] = useState<City[]>([]);
  const [message, setMessage] = useState("");
  const [active, setActive] = useState(-1);
  const open = matches.length > 0 || message !== "";

  const close = useCallback(() => {
    setMatches([]);
    setMessage("");
    setActive(-1);
  }, []);
  const choose = useCallback(
    (next: City) => {
      typing.current = false;
      setCity(next);
      setText(label(next));
      close();
    },
    [close],
  );

  useEffect(() => {
    if (!canvas.current) return;
    const created = createGlobe(canvas.current, LONDON, async (lat, lon) => {
      const nearest = nearestCity(await loadCities().catch(() => []), lat, lon);
      if (nearest) choose(nearest);
    });
    globe.current = created;

    let alive = true;
    loadCities()
      .then((cities) => {
        const mine = cityForVisitor(cities);
        if (alive && mine && !typing.current) choose(mine);
      })
      .catch(() => {}); // London stays; searching will try again and explain

    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 20_000);
    return () => {
      alive = false;
      window.clearInterval(timer);
      created.destroy();
    };
  }, [choose]);

  useEffect(() => globe.current?.show(city), [city]);

  const search = async (value: string) => {
    typing.current = true;
    setText(value);
    setActive(-1);
    if (!value.trim()) return close();
    try {
      const found = searchCities(await loadCities(), value);
      setMatches(found);
      setMessage(found.length ? "" : "No city found. Try the nearest large one.");
    } catch {
      setMatches([]);
      setMessage("The city list did not load. Check your connection and type again.");
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const direction = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (direction && matches.length) {
      event.preventDefault();
      setActive((active + direction + matches.length) % matches.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const match = matches[Math.max(0, active)];
      if (match) choose(match);
    } else if (event.key === "Escape") {
      close();
    }
  };

  return (
    <>
      <canvas
        ref={canvas}
        className="globe"
        role="img"
        aria-label="Globe you can turn and tap, showing my location, the chosen city and where it is daylight now"
      />
      <div className="clocks">
        <div><b>{now ? clock(MY_ZONE, now) : "\u00a0"}</b><span>My time</span></div>
        <div><b>{now ? clock(city.zone, now) : "\u00a0"}</b><span>{city.name}</span></div>
      </div>
      <p className="tzl">{now && compareDays(city)} Blue on the globe is daylight now.</p>
      <div className="pickc">
        <label htmlFor="city">Your city</label>
        <input
          id="city"
          role="combobox"
          aria-expanded={open}
          aria-controls="cities"
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `city-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
          value={text}
          onFocus={(e) => e.target.select()}
          onChange={(e) => search(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => {
            typing.current = false;
            close();
            setText(label(city));
          }}
        />
        {/* Pressing an option must not blur the field first */}
        <ul id="cities" role="listbox" aria-label="Cities" hidden={!open} onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()}>
          {matches.map((match, i) => (
            <li key={`${label(match)}${match.lat}${match.lon}`} id={`city-${i}`} role="option" aria-selected={i === active} onClick={() => choose(match)}>
              {match.name}<span>{match.country}</span>
            </li>
          ))}
          {message && <li>{message}</li>}
        </ul>
      </div>
    </>
  );
}
