"use client";

import { SectionHeader } from "../shared/SectionHeader";
import { useState } from "react";
import { cvFiles, cvHref, socials } from "@/content/portfolio";
import { profileStatic as profile } from "@/content/profile";
import { useTranslation } from "@/lib/i18n/context";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiFileText,
  FiMail,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { BackgroundLetter } from "../shared/BackgroundLetter";
import { TreeMark } from "../shared/TreeMark";

export const Contact = () => {
  const { t, language } = useTranslation();
  const [intent, setIntent] = useState("servicio");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const MAX_MESSAGE = 2000;
  const [messageLength, setMessageLength] = useState(0);

  const intents = [
    { value: "servicio", label: t.contact.intents.service },
    { value: "posicion", label: t.contact.intents.position },
    { value: "otro", label: t.contact.intents.other },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      intent,
      message: formData.get("message"),
      contactCheck: formData.get("contact_check") || "",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed");

      setStatus("sent");
      form.reset();
      setMessageLength(0);
    } catch {
      setStatus("error");
    }
  };

  // Direct channels, at hand without filling in the form.
  const channels = [
    {
      key: "email",
      href: socials.email,
      label: t.contact.channels.email,
      value: profile.email,
      Icon: FiMail,
    },
    {
      key: "whatsapp",
      href: socials.whatsapp,
      label: "WhatsApp",
      value: t.contact.channels.whatsappAction,
      Icon: FaWhatsapp,
      newTab: true,
    },
    {
      key: "resume",
      href: cvHref(language),
      label: t.contact.channels.resume,
      value: t.contact.channels.resumeFile,
      Icon: FiFileText,
      download: cvFiles[language],
    },
  ];

  return (
    <section id="contacto" className="relative isolate overflow-hidden py-24">
      <BackgroundLetter letter="O" />
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeader
            eyebrow={t.contact.header.eyebrow}
            title={t.contact.header.title}
            description={t.contact.header.description}
            index="06"
            size="lg"
          />

          <ul
            aria-label={t.footer.titleContact}
            className="mt-8 border-b border-border"
          >
            {channels.map(({ key, href, label, value, Icon, newTab, download }) => (
              <li key={key} className="border-t border-border">
                <a
                  href={href}
                  {...(newTab
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  {...(download ? { download } : {})}
                  className="group grid min-h-17 grid-cols-[2.5rem_1fr_auto] items-center py-2 transition-colors hover:text-accent"
                >
                  <Icon aria-hidden="true" className="size-4.5 text-accent" />
                  <span className="min-w-0">
                    <span className="block font-mono-tech text-[0.6875rem] uppercase tracking-[0.08em] text-muted-foreground">
                      {label}
                    </span>
                    <span className="mt-0.5 block break-words text-foreground group-hover:text-accent">
                      {value}
                    </span>
                  </span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-[transform,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:text-accent"
                  />
                  {newTab && <span className="sr-only">({t.common.newTab})</span>}
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
            <TreeMark className="size-6 shrink-0 text-accent/70" />
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="size-2 rounded-full bg-[#91c6a4]" />
              {t.hero.availability}
            </span>
          </p>
        </div>

        <form
          className="relative rounded-2xl border border-border bg-surface p-6 sm:p-10"
          onSubmit={handleSubmit}
          aria-describedby="contact-help"
        >
          <input
            type="text"
            name="contact_check"
            tabIndex={-1}
            autoComplete="new-password"
            className="pointer-events-none absolute left-[-9999px] top-0 h-0 w-0 opacity-0"
            aria-hidden="true"
          />

          <p className="font-display text-3xl leading-tight sm:text-4xl">
            {t.contact.greeting}
          </p>

          <fieldset className="mt-6">
            <legend id="contact-intent" className="mb-3 text-[0.9375rem] text-muted-foreground">
              {t.contact.intentionLead}
            </legend>
            <div
              role="radiogroup"
              aria-labelledby="contact-intent"
              className="flex flex-wrap gap-2 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
            >
              {intents.map((opt) => {
                const active = intent === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={`flex min-h-11 cursor-pointer items-center rounded-3xl border px-4 py-2 text-sm leading-snug transition-colors focus-within:outline-2 focus-within:outline-accent focus-within:outline-offset-2 ${active
                        ? "border-accent bg-accent/12 text-foreground"
                        : "border-border text-muted-foreground hover:border-primary/40"
                      }`}
                  >
                    <input
                      type="radio"
                      name="intent"
                      value={opt.value}
                      checked={active}
                      onChange={() => setIntent(opt.value)}
                      className="sr-only"
                    />
                    {opt.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="c-name"
                className="text-sm font-medium text-foreground/90"
              >
                {t.contact.labels.name}
              </label>
              <input
                id="c-name"
                name="name"
                required
                type="text"
                maxLength={100}
                autoComplete="name"
                className="contact-line mt-1"
                placeholder={t.contact.placeholders.name}
              />
            </div>
            <div>
              <label
                htmlFor="c-email"
                className="text-sm font-medium text-foreground/90"
              >
                {t.contact.labels.email}
              </label>
              <input
                id="c-email"
                name="email"
                required
                type="email"
                autoComplete="email"
                className="contact-line mt-1"
                placeholder={t.contact.placeholders.email}
              />
            </div>
          </div>

          <div className="mt-7">
            <label
              htmlFor="c-message"
              className="text-sm font-medium text-foreground/90"
            >
              {t.contact.labels.message}
            </label>
            <textarea
              id="c-message"
              name="message"
              required
              minLength={10}
              maxLength={MAX_MESSAGE}
              rows={5}
              onChange={(e) => setMessageLength(e.target.value.length)}
              className="contact-ruled mt-2"
              placeholder={
                intent === "posicion"
                  ? t.contact.placeholders.position
                  : intent === "servicio"
                    ? t.contact.placeholders.service
                    : t.contact.placeholders.other
              }
            />
          </div>

          <div className="mt-2 flex items-start justify-between gap-4">
            <div
              id="contact-help"
              className={`text-sm leading-relaxed ${status === "error" ? "text-destructive" : "text-muted-foreground"}`}
              role="status"
              aria-live="polite"
            >
              {status === "error" ? (
                <span className="contact-error">{t.contact.error}</span>
              ) : (
                t.contact.help
              )}
            </div>
            <div className="shrink-0 font-mono-tech text-xs leading-relaxed text-muted-foreground">
              {messageLength}/{MAX_MESSAGE}
            </div>
          </div>
          {/* Announces a sent message to screen readers. Sighted visitors see
              the same text on the button. */}
          <p className="sr-only" role="status">
            {status === "sent" ? t.contact.button.sent : ""}
          </p>

          <div className="mt-7 flex justify-end">
            <button
              type="submit"
              disabled={status === "sending" || status === "sent"}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 font-mono-tech text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 disabled:opacity-70 sm:w-auto"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              {status === "sent" ? (
                <>
                  {t.contact.button.sent}
                  <FiCheck aria-hidden="true" className="contact-check size-4 shrink-0" />
                </>
              ) : status === "sending" ? (
                <>{t.contact.button.sending}</>
              ) : (
                <>
                  {t.contact.button.send}
                  <FiArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
