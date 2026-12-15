"use client";

import { useEffect, useState, type FormEvent } from "react";
import { beta } from "@/lib/content";
import Reveal from "./Reveal";
import { ArrowUpRight, CheckIcon, SparkIcon } from "./Icons";

const STORAGE_KEY = "yvy-beta-email";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "sending" | "success";

export default function BetaSignup() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot anti-bots
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState("");

  // Si ya se registró en este navegador, mostramos directamente la confirmación.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && EMAIL_RE.test(saved)) {
        setRegistered(saved);
        setStatus("success");
      }
    } catch {
      /* localStorage no disponible: seguimos con el formulario */
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = email.trim().toLowerCase();

    if (!EMAIL_RE.test(clean)) {
      setError(beta.errorInvalid);
      return;
    }

    setError("");
    setStatus("sending");

    let res: Response;
    try {
      res = await fetch("/api/beta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: clean, website }),
      });
    } catch {
      setStatus("idle");
      setError(beta.errorGeneric);
      return;
    }

    const data = (await res.json().catch(() => null)) as
      | { ok?: boolean; error?: string }
      | null;

    if (!res.ok || !data?.ok) {
      setStatus("idle");
      setError(data?.error || beta.errorGeneric);
      return;
    }

    setRegistered(clean);
    setStatus("success");
    try {
      window.localStorage.setItem(STORAGE_KEY, clean);
    } catch {
      /* sin persistencia local: no pasa nada */
    }
  }

  function resetForm() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* nada */
    }
    setEmail("");
    setRegistered("");
    setError("");
    setStatus("idle");
  }

  return (
    <section className="section section-beta" id="beta">
      <div className="container">
        <Reveal>
          <div className="beta-panel">
            <SparkIcon size={30} className="beta-spark beta-spark-a" />
            <SparkIcon size={22} className="beta-spark beta-spark-b" />

            <div className="beta-copy">
              <span className="eyebrow eyebrow-lime">{beta.eyebrow}</span>
              <h2>{beta.title}</h2>
              <p>{beta.description}</p>
              <ul className="beta-perks">
                {beta.perks.map((perk) => (
                  <li key={perk}>
                    <span className="beta-check">
                      <CheckIcon size={13} />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <div className="beta-card">
              {status === "success" ? (
                <div className="beta-success" role="status" aria-live="polite">
                  <span className="beta-success-icon">
                    <CheckIcon size={32} />
                  </span>
                  <h3>{beta.successTitle}</h3>
                  <p>
                    {beta.successText} <strong>{registered}</strong>
                  </p>
                  <p className="beta-success-note">{beta.successNote}</p>
                  <button type="button" className="beta-again" onClick={resetForm}>
                    {beta.againLabel}
                  </button>
                </div>
              ) : (
                <form className="beta-form" onSubmit={handleSubmit} noValidate>
                  <label htmlFor="beta-email">{beta.formLabel}</label>
                  <div className="beta-row">
                    <input
                      id="beta-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder={beta.placeholder}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      disabled={status === "sending"}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? "beta-error" : "beta-note"}
                    />
                    <button
                      type="submit"
                      className="beta-submit"
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? beta.sendingLabel : beta.ctaLabel}
                      <ArrowUpRight size={18} />
                    </button>
                  </div>

                  <input
                    className="beta-hp"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />

                  {error && (
                    <p className="beta-error" id="beta-error" role="alert">
                      {error}
                    </p>
                  )}

                  <p className="beta-note" id="beta-note">
                    {beta.note}
                  </p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
