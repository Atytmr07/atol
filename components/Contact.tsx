"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";
import AnimatedUnderline from "./AnimatedUnderline";
import { useI18n } from "@/lib/i18n";

export default function Contact() {
  const { t } = useI18n();
  return (
    <section id="contact" className="relative bg-canvas pt-28 md:pt-40 px-6 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium">
              <span className="w-6 h-px bg-turq" />
              {t.contact.eyebrow}
            </span>
            <h2
              className="mt-6 font-display font-extrabold tracking-tightest text-teal leading-[0.95]"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4.6rem)" }}
            >
              {t.contact.titleA}
              <span className="relative inline-block text-turq">
                {t.contact.titleAccent}
                <AnimatedUnderline
                  variant="scribble"
                  delay={0.3}
                  duration={1.2}
                  strokeWidth={4}
                  className="absolute left-0 right-0 -bottom-3 h-4 text-turq-bright"
                />
              </span>
              {t.contact.titleB}
              <br />
              {t.contact.titleC}
            </h2>
            <p className="mt-6 text-teal/75 text-base md:text-lg max-w-md leading-relaxed">
              {t.contact.desc}
            </p>

            <ul className="mt-10 space-y-4">
              <ContactItem
                label={t.contact.emailLabel}
                value="hello@atol.studio"
                href="mailto:hello@atol.studio"
              />
              <ContactItem
                label={t.contact.phoneLabel}
                value="+90 (212) 000 00 00"
                href="tel:+902120000000"
              />
              <ContactItem
                label={t.contact.studioLabel}
                value={t.contact.studioValue}
              />
            </ul>
          </Reveal>

          <Reveal className="md:col-span-7" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>

      <BigOutro text={t.contact.outro} />
      <Footer />
    </section>
  );
}

function ContactItem({ label, value, href }: { label: string; value: string; href?: string }) {
  const content = (
    <div className="group flex items-center justify-between gap-6 border-b border-teal/10 py-4">
      <span className="text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium">{label}</span>
      <span
        className={`font-display font-semibold text-teal tracking-tight ${href ? "link-underline group-hover:text-turq" : ""} transition-colors duration-500`}
        style={{ fontSize: "clamp(1rem, 1.4vw, 1.4rem)" }}
      >
        {value}
      </span>
    </div>
  );
  if (href) {
    return (
      <li>
        <a href={href} data-cursor="link">
          {content}
        </a>
      </li>
    );
  }
  return <li>{content}</li>;
}

function ContactForm() {
  const { t } = useI18n();
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 1100);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] border border-teal/10 bg-mist p-7 md:p-10"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <Field id="name" label={t.contact.fields.name.label} placeholder={t.contact.fields.name.placeholder} />
        <Field id="email" label={t.contact.fields.email.label} placeholder={t.contact.fields.email.placeholder} type="email" />
        <Field id="company" label={t.contact.fields.company.label} placeholder={t.contact.fields.company.placeholder} />
        <Field id="budget" label={t.contact.fields.budget.label} placeholder={t.contact.fields.budget.placeholder} />
      </div>

      <div className="mt-6">
        <Field id="message" label={t.contact.fields.message.label} placeholder={t.contact.fields.message.placeholder} textarea />
      </div>

      <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="text-xs text-teal/55 max-w-sm">
          {t.contact.privacyA}
          <a href="#" className="link-underline text-teal/75">{t.contact.privacyLink}</a>
          {t.contact.privacyB}
        </p>

        <MagneticButton cursor="link">
          <span
            className={`inline-flex items-center gap-2 rounded-full text-canvas dark:text-teal-ink text-sm font-medium px-6 py-3.5 transition-colors duration-500 ${
              sent
                ? "bg-turq dark:bg-turq-bright"
                : "bg-teal dark:bg-turq hover:bg-turq dark:hover:bg-turq-bright"
            }`}
          >
            {sent ? t.contact.sent : submitting ? t.contact.sending : t.contact.submit}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14" />
              <path d="m13 5 7 7-7 7" />
            </svg>
          </span>
        </MagneticButton>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  placeholder,
  type = "text",
  textarea = false
}: {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <label htmlFor={id} className="field block">
      <span className="text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium">
        {label}
      </span>
      {textarea ? (
        <textarea id={id} name={id} rows={4} placeholder={placeholder} />
      ) : (
        <input id={id} name={id} type={type} placeholder={placeholder} />
      )}
      <span className="field-bar" />
    </label>
  );
}

function BigOutro({ text }: { text: string }) {
  return (
    <div className="relative mt-28 md:mt-40 -mx-6 md:-mx-10 overflow-hidden">
      <div className="relative w-full">
        <h2
          aria-label={text}
          className="font-display font-extrabold text-turq leading-[0.82] tracking-crush text-center select-none"
          style={{ fontSize: "clamp(4rem, 18vw, 18rem)" }}
        >
          {text}
        </h2>
      </div>
    </div>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-20 md:mt-28 border-t border-teal/10 -mx-6 md:-mx-10 px-6 md:px-10">
      <div className="mx-auto max-w-7xl py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm">
        <p className="text-teal/65">{t.contact.footerCopy}</p>
        <ul className="flex items-center gap-6">
          <li><a className="link-underline text-teal/75 hover:text-teal" data-cursor="link" href="#">Instagram</a></li>
          <li><a className="link-underline text-teal/75 hover:text-teal" data-cursor="link" href="#">LinkedIn</a></li>
          <li><a className="link-underline text-teal/75 hover:text-teal" data-cursor="link" href="#">Behance</a></li>
          <li><a className="link-underline text-teal/75 hover:text-teal" data-cursor="link" href="#">Dribbble</a></li>
        </ul>
      </div>
    </footer>
  );
}
