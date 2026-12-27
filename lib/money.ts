export const MAIN_CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "NGN"];

const FALLBACK = ["AED", "CHF", "GHS", "INR", "KES", "NZD", "SGD", "ZAR"];
const STEPS = [250, 500, 750, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 50000];
const NAIRA_STEPS = [
  100_000, 200_000, 300_000, 500_000, 750_000, 1_000_000, 1_500_000, 2_000_000,
  3_000_000, 5_000_000, 7_500_000, 10_000_000, 15_000_000, 20_000_000, 30_000_000,
];

export const budgetSteps = (currency: string) => (currency === "NGN" ? NAIRA_STEPS : STEPS);

export const otherCurrencies = () => {
  const all =
    typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("currency") : FALLBACK;
  return all.filter((c) => !MAIN_CURRENCIES.includes(c));
};

export const currencySymbol = (currency: string) => {
  try {
    const parts = new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
    }).formatToParts(0);
    return parts.find((p) => p.type === "currency")?.value ?? currency;
  } catch {
    return currency;
  }
};

export const currencyName = (currency: string) => {
  try {
    return new Intl.DisplayNames("en", { type: "currency" }).of(currency) ?? currency;
  } catch {
    return currency;
  }
};

export const formatMoney = (amount: number, currency: string) =>
  `${currencySymbol(currency)}${amount.toLocaleString("en")} ${currency}`;

const EURO = /^Europe\/(Berlin|Paris|Madrid|Rome|Amsterdam|Brussels|Vienna|Dublin|Lisbon|Helsinki|Athens)$/;
const CANADA = /^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax)$/;

/** A sensible starting currency from the visitor's time zone. They can change it. */
export const guessCurrency = () => {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  if (zone === "Africa/Lagos") return "NGN";
  if (zone === "Europe/London") return "GBP";
  if (EURO.test(zone)) return "EUR";
  if (CANADA.test(zone)) return "CAD";
  if (zone.startsWith("Australia/")) return "AUD";
  return "USD";
};
