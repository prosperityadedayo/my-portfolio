"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  budgetSteps,
  currencyName,
  currencySymbol,
  formatMoney,
  guessCurrency,
  MAIN_CURRENCIES,
  otherCurrencies,
} from "@/lib/money";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const types = [...services.map((s) => s.name), "Agency support", "Not sure yet"];
const timings = ["As soon as possible", "Within 1 to 3 months", "Later than that"];

const empty = { type: "", message: "", timing: "", name: "", email: "" };
type Fields = typeof empty;
type Errors = Partial<Record<"message" | "name" | "email", string>>;

function check(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.message.trim().length < 10) errors.message = "Add a sentence or two about the project.";
  if (!fields.name.trim()) errors.name = "Add your name so I know who to reply to.";
  if (!/^\S+@\S+\.\S+$/.test(fields.email.trim()))
    errors.email = "Check the address. It should look like name@company.com.";
  return errors;
}

export function ContactForm() {
  const [fields, setFields] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [currency, setCurrency] = useState("USD");
  const [amount, setAmount] = useState(0);
  const [others, setOthers] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const trap = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  // Things only the browser knows: time zone, currencies, and how the visitor got here.
  // They have to wait until after the first render, or it would not match the server's HTML.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrency(guessCurrency());
    setOthers(otherCurrencies());
    const type = new URLSearchParams(window.location.search).get("type") ?? "";
    let question = "";
    try {
      question = sessionStorage.getItem("question") ?? "";
    } catch {}
    setFields((f) => ({
      ...f,
      type: types.includes(type) ? type : question ? "Not sure yet" : f.type,
      message: question || f.message,
    }));
  }, []);

  useEffect(() => {
    if (status !== "sent") return;
    result.current?.focus({ preventScroll: true });
    result.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const set = (name: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const pickCurrency = (next: string) => {
    if (!next) return;
    // An amount means something different in another currency, so it only stays between similar ones.
    const similar = MAIN_CURRENCIES.slice(0, 5);
    if (!similar.includes(currency) || !similar.includes(next)) setAmount(0);
    setCurrency(next);
  };

  const steps = budgetSteps(currency);
  const budget = amount ? formatMoney(amount, currency) : "";
  const reached = steps.findIndex((s) => s >= amount);
  const slider = amount ? (reached < 0 ? steps.length : reached + 1) : 0;
  const isMain = MAIN_CURRENCIES.includes(currency);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    const found = check(fields);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(first)?.focus();

    setStatus("sending");
    try {
      if (!ACCESS_KEY) throw new Error("NEXT_PUBLIC_WEB3FORMS_KEY is not set");
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Project enquiry from ${fields.name.trim()}`,
          from_name: "Portfolio contact form",
          name: fields.name.trim(),
          email: fields.email.trim(),
          project: fields.type || "Not chosen",
          budget: budget || "Not decided yet",
          timing: fields.timing || "Not decided yet",
          message: fields.message.trim(),
          botcheck: trap.current?.checked ?? false,
        }),
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.message);
      try {
        sessionStorage.removeItem("question");
      } catch {}
      setStatus("sent");
    } catch (error) {
      console.error("Contact form:", error);
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="done">
        <h2 ref={result} tabIndex={-1}>Message sent, {fields.name.trim()}.</h2>
        <p className="lead">I&apos;ll reply to {fields.email.trim()}.</p>
        <dl className="facts">
          {fields.type && <div><dt>Project</dt><dd>{fields.type}</dd></div>}
          <div><dt>Details</dt><dd>{fields.message}</dd></div>
          {budget && <div><dt>Budget</dt><dd>{budget}</dd></div>}
          {fields.timing && <div><dt>Timing</dt><dd>{fields.timing}</dd></div>}
        </dl>
        <div className="acts">
          <button className="btn" onClick={() => { setFields(empty); setAmount(0); setStatus("idle"); }}>
            Write another message
          </button>
        </div>
      </div>
    );
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(fields.message)}`;
  const invalid = (name: keyof Errors) => ({ "aria-invalid": !!errors[name], "aria-describedby": `${name}-error` });

  return (
    <form onSubmit={submit} noValidate>
      <input ref={trap} type="checkbox" name="botcheck" className="trap" tabIndex={-1} aria-hidden />

      <fieldset className="f">
        <legend>What is it?</legend>
        <div className="opts">
          {types.map((type) => (
            <label key={type}>
              <input type="radio" name="type" checked={fields.type === type} onChange={() => set("type", type)} />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="f">
        <label htmlFor="message">Your project</label>
        <textarea id="message" value={fields.message} onChange={(e) => set("message", e.target.value)} {...invalid("message")} />
        <p className="err" id="message-error">{errors.message}</p>
      </div>

      <fieldset className="f">
        <legend>Budget <small>(optional)</small></legend>
        <div className="opts cur">
          {MAIN_CURRENCIES.map((c) => (
            <label key={c} title={currencyName(c)}>
              <input type="radio" name="currency" checked={c === currency} onChange={() => pickCurrency(c)} />
              {currencySymbol(c)} {c}
            </label>
          ))}
          <select aria-label="Another currency" value={isMain ? "" : currency} onChange={(e) => pickCurrency(e.target.value)}>
            <option value="">More currencies</option>
            {others.map((c) => <option key={c} value={c}>{c}, {currencyName(c)}</option>)}
          </select>
        </div>
        <div className="amt">
          <span>{currencySymbol(currency)}</span>
          <input
            aria-label="Budget amount"
            inputMode="numeric"
            autoComplete="off"
            placeholder="Not decided yet"
            value={amount ? amount.toLocaleString("en") : ""}
            onChange={(e) => setAmount(Number(e.target.value.replace(/\D/g, "").slice(0, 12)))}
          />
        </div>
        {isMain && (
          <input
            type="range"
            min={0}
            max={steps.length}
            value={slider}
            aria-label="Budget amount, by slider"
            aria-valuetext={budget || "Not decided yet"}
            onChange={(e) => setAmount(steps[Number(e.target.value) - 1] ?? 0)}
          />
        )}
        <p className="hint">Rough is fine. Slide, or type an amount. The proposal confirms the final price and currency.</p>
      </fieldset>

      <div className="f">
        <label htmlFor="timing">Timing <small>(optional)</small></label>
        <select id="timing" value={fields.timing} onChange={(e) => set("timing", e.target.value)}>
          <option value="">Not decided yet</option>
          {timings.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      <div className="pair">
        <div className="f">
          <label htmlFor="name">Your name</label>
          <input id="name" autoComplete="name" value={fields.name} onChange={(e) => set("name", e.target.value)} {...invalid("name")} />
          <p className="err" id="name-error">{errors.name}</p>
        </div>
        <div className="f">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" value={fields.email} onChange={(e) => set("email", e.target.value)} {...invalid("email")} />
          <p className="err" id="email-error">{errors.email}</p>
        </div>
      </div>

      <button className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <p className="err" role="alert">
        {status === "failed" && (
          <>Your message did not send. Try again, or <a href={mailto}>email it to {site.email}</a>.</>
        )}
      </p>
    </form>
  );
}
