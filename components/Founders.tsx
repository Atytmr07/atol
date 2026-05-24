"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import AnimatedUnderline from "./AnimatedUnderline";
import { useI18n } from "@/lib/i18n";

type Founder = {
  name: string;
  role: string;
  bio: string;
  tagline: string;
  initials: string;
  image?: string;
  socials: { label: string; href: string }[];
};

export default function Founders() {
  const { t } = useI18n();

  return (
    <section className="relative mt-24 md:mt-36">
      <div className="grid md:grid-cols-12 gap-8 mb-10 md:mb-16">
        <Reveal className="md:col-span-4">
          <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium">
            <span className="w-6 h-px bg-turq" />
            {t.who.foundersEyebrow}
          </span>
        </Reveal>
        <Reveal className="md:col-span-8" delay={0.08}>
          <h3
            className="font-display font-extrabold tracking-tightest text-teal leading-[0.95]"
            style={{ fontSize: "clamp(2rem, 4.5vw, 4rem)" }}
          >
            {t.who.foundersTitleA}
            <span className="relative inline-block text-turq">
              {t.who.foundersTitleAccent}
              <AnimatedUnderline
                variant="double"
                delay={0.3}
                duration={1.1}
                strokeWidth={3}
                className="absolute left-0 right-0 -bottom-3 h-4 text-turq-bright"
              />
            </span>
            {t.who.foundersTitleB}
          </h3>
          <p className="mt-5 max-w-xl text-teal/75 text-base md:text-lg leading-relaxed">
            {t.who.foundersDesc}
          </p>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {t.who.founders.map((f, i) => (
          <Reveal key={f.name} delay={i * 0.12}>
            <FounderCard founder={f} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FounderCard({ founder, index }: { founder: Founder; index: number }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  // Subtle 3D tilt on hover (transform-only, GPU-friendly)
  const px = useMotionValue(0); // -1..1
  const py = useMotionValue(0);
  const rotX = useSpring(useTransform(py, (v) => v * -6), { stiffness: 180, damping: 18 });
  const rotY = useSpring(useTransform(px, (v) => v * 6), { stiffness: 180, damping: 18 });
  const liftY = useSpring(0, { stiffness: 220, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    px.set(nx * 2);
    py.set(ny * 2);
  };

  const onEnter = () => {
    setHovered(true);
    liftY.set(-8);
  };
  const onLeave = () => {
    setHovered(false);
    px.set(0);
    py.set(0);
    liftY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseMove={onMove}
      data-cursor="view"
      data-cursor-label="BIO"
      style={{
        rotateX: rotX,
        rotateY: rotY,
        y: liftY,
        transformPerspective: 1200,
        willChange: "transform"
      }}
      className="group relative overflow-hidden rounded-[28px] border border-teal/10 bg-card"
    >
      <div className="grid md:grid-cols-5 gap-0">
        <Portrait founder={founder} hovered={hovered} index={index} />
        <Body founder={founder} index={index} />
      </div>

      {/* Animated turquoise outline that traces in on hover */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        <motion.rect
          x="1"
          y="1"
          width="100%"
          height="100%"
          rx="27"
          ry="27"
          fill="none"
          stroke="#5AC3C8"
          strokeWidth="1.5"
          pathLength={1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: hovered ? 1 : 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ strokeDasharray: 1, strokeDashoffset: 0 }}
        />
      </svg>
    </motion.article>
  );
}

function Portrait({
  founder,
  hovered,
  index
}: {
  founder: Founder;
  hovered: boolean;
  index: number;
}) {
  const [imgOk, setImgOk] = useState(Boolean(founder.image));

  return (
    <div className="md:col-span-2 relative overflow-hidden md:rounded-l-[28px] aspect-[4/5] md:aspect-auto md:min-h-[440px]">
      {imgOk && founder.image ? (
        <motion.img
          src={founder.image}
          alt={founder.name}
          onError={() => setImgOk(false)}
          loading="lazy"
          decoding="async"
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: "transform" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <PortraitPlaceholder founder={founder} hovered={hovered} index={index} />
      )}

      {/* Bottom-up teal gradient — always dark for portrait readability */}
      <motion.div
        aria-hidden
        animate={{ opacity: hovered ? 0.92 : 0.6 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0A2630] via-[#1B5265]/40 to-transparent"
      />

      {/* Floating index chip */}
      <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-card/85 backdrop-blur-sm px-3 py-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-turq" />
        <span className="text-[10px] tracking-[0.28em] uppercase font-semibold text-teal">
          0{index + 1} · Co-Founder
        </span>
      </div>

      {/* Animated tagline pill that slides up on hover */}
      <motion.div
        animate={{ y: hovered ? 0 : 30, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "transform, opacity" }}
        className="absolute left-4 right-4 bottom-4"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-turq/95 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white">
          <ArrowSm />
          {founder.tagline}
        </div>
      </motion.div>
    </div>
  );
}

function PortraitPlaceholder({
  founder,
  hovered,
  index
}: {
  founder: Founder;
  hovered: boolean;
  index: number;
}) {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(160deg,#1B5265_0%,#0F3744_70%,#0A2630_100%)] overflow-hidden">
      {/* Decorative rings */}
      <motion.div
        animate={{ rotate: hovered ? 90 : 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "transform" }}
        className="absolute -right-20 -top-20 w-[280px] h-[280px] rounded-full border border-turq/25"
      />
      <motion.div
        animate={{ rotate: hovered ? -90 : 0 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "transform" }}
        className="absolute -left-16 -bottom-16 w-[220px] h-[220px] rounded-full border border-turq/15"
      />

      {/* Grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        }}
      />

      {/* Initials — huge typography */}
      <motion.div
        animate={{ y: hovered ? -6 : 0, scale: hovered ? 1.04 : 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        style={{ willChange: "transform" }}
        className="absolute inset-0 grid place-items-center"
      >
        <span
          className="font-display font-extrabold text-turq tracking-crush leading-none select-none"
          style={{ fontSize: "clamp(7rem, 14vw, 14rem)" }}
        >
          {founder.initials}
        </span>
      </motion.div>

      {/* Index number watermark */}
      <span className="absolute bottom-4 right-5 font-display font-extrabold text-white/10 leading-none select-none" style={{ fontSize: "5rem" }}>
        0{index + 1}
      </span>
    </div>
  );
}

function Body({ founder, index }: { founder: Founder; index: number }) {
  return (
    <div className="md:col-span-3 p-7 md:p-10 flex flex-col justify-between gap-8">
      <div>
        {/* Name with animated underline */}
        <h4
          className="font-display font-extrabold tracking-tightest text-teal leading-[0.95] relative inline-block"
          style={{ fontSize: "clamp(1.8rem, 2.6vw, 2.6rem)" }}
        >
          {founder.name}
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left center", willChange: "transform" }}
            className="absolute -bottom-1 left-0 right-0 h-[3px] bg-turq"
          />
        </h4>

        <p className="mt-3 text-[12px] tracking-[0.22em] uppercase font-semibold text-teal/60">
          {founder.role}
        </p>

        <p className="mt-6 text-teal/80 leading-relaxed text-base md:text-[17px]">
          {founder.bio}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 pt-6 border-t border-teal/10">
        <ul className="flex items-center gap-1">
          {founder.socials.map((s, i) => (
            <li key={s.label}>
              <motion.a
                href={s.href}
                data-cursor="link"
                whileHover={{ y: -2, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                style={{ willChange: "transform" }}
                className="link-underline inline-flex items-center px-3 py-1.5 text-[12px] font-medium tracking-wide text-teal/75 hover:text-teal rounded-full"
              >
                {s.label}
              </motion.a>
            </li>
          ))}
        </ul>

        <motion.span
          whileHover={{ x: 4 }}
          transition={{ type: "spring", stiffness: 320, damping: 20 }}
          className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-wide text-turq"
        >
          mailto
          <ArrowSm />
        </motion.span>
      </div>
    </div>
  );
}

function ArrowSm() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  );
}
