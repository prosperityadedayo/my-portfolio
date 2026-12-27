"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useRef } from "react";

/** Carries a visitor's question over to the contact form. */
export function AskQuestion() {
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const question = input.current?.value.trim();
    if (!question) return input.current?.focus();
    // Session storage keeps the visitor's words out of the address bar.
    try {
      sessionStorage.setItem("question", question);
    } catch {}
    router.push("/contact");
  };

  return (
    <form className="own" onSubmit={submit} noValidate>
      <label htmlFor="own">Ask your own question</label>
      <div>
        <input id="own" ref={input} autoComplete="off" placeholder="What would you like to know?" />
        <button className="btn">Ask me</button>
      </div>
    </form>
  );
}
