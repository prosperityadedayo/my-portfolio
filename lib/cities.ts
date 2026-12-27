export type City = {
  name: string;
  country: string;
  lat: number;
  lon: number;
  zone: string;
  /** Lower-case text without accents, for searching */
  search: string;
  countrySearch: string;
};

type CityFile = {
  zones: string[];
  countries: string[];
  /** name, plain name if different, country, latitude, longitude, zone */
  cities: [string, string, number, number, number, number][];
};

export const LONDON: City = {
  name: "London",
  country: "United Kingdom",
  lat: 51.5,
  lon: -0.1,
  zone: "Europe/London",
  search: "london",
  countrySearch: "united kingdom",
};

const plain = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

let loading: Promise<City[]> | null = null;

/** More than 7,000 cities, largest first. Fetched once, when first needed. */
export function loadCities() {
  loading ??= fetch("/data/cities.json")
    .then((response) => {
      if (!response.ok) throw new Error(`City list: ${response.status}`);
      return response.json() as Promise<CityFile>;
    })
    .then((file) =>
      file.cities.map(([name, plainName, country, lat, lon, zone]) => ({
        name,
        country: file.countries[country],
        lat,
        lon,
        zone: file.zones[zone],
        search: plain(`${name} ${plainName}`),
        countrySearch: plain(file.countries[country]),
      })),
    )
    .catch((error) => {
      loading = null; // allow another try
      throw error;
    });
  return loading;
}

/** Cities that start with the text, then countries, then anything containing it. */
export function searchCities(cities: City[], text: string, limit = 8) {
  const query = plain(text.trim().split(",")[0]);
  if (!query) return [];
  const byName = cities.filter((c) => c.search.startsWith(query));
  const byCountry = cities.filter((c) => c.countrySearch.startsWith(query));
  const anywhere = cities.filter((c) => c.search.includes(query));
  return Array.from(new Set([...byName, ...byCountry, ...anywhere])).slice(0, limit);
}

/** Browsers name some zones differently (Asia/Calcutta and Asia/Kolkata), so compare resolved names. */
const resolveZone = (timeZone: string) => {
  try {
    return new Intl.DateTimeFormat("en", { timeZone }).resolvedOptions().timeZone;
  } catch {
    return timeZone;
  }
};

/** The largest city in the visitor's own time zone. */
export function cityForVisitor(cities: City[]) {
  const mine = resolveZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  const matching = new Set(
    Array.from(new Set(cities.map((c) => c.zone))).filter((z) => resolveZone(z) === mine),
  );
  return cities.find((c) => matching.has(c.zone));
}

/** Hours ahead of UTC right now, daylight saving included. */
export function hoursFromUtc(timeZone: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const local = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  return (local / 60_000 - Math.floor(now.getTime() / 60_000)) / 60;
}

export const clock = (timeZone: string, now = new Date()) =>
  new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" }).format(now);
