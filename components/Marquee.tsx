"use client";

import { useI18n } from "@/lib/i18n";

export default function Marquee() {
  const { t } = useI18n();
  const row = [...t.marquee, ...t.marquee];
  return (
    <section
      aria-hidden
      className="relative overflow-hidden border-y border-teal/10 bg-mist py-6 md:py-8"
    >
      <div className="flex w-max animate-marquee will-change-transform">
        {row.map((label, i) => (
          <span
            key={i}
            className="flex items-center gap-8 px-6 md:px-10 text-teal/75 font-medium"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2.75rem)", letterSpacing: "-0.02em" }}
          >
            <span>{label}</span>
            <span className="text-turq text-3xl leading-none">✺</span>
          </span>
        ))}
      </div>
    </section>
  );
}
