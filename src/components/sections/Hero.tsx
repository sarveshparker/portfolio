"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [first, ...rest] = profile.name.split(" ");
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section id="top" aria-label="Introduction" className="relative pt-16">
      <div className="shell grid grid-cols-12 gap-x-6 pt-10 pb-20 md:pt-16 md:pb-28">
        {/* Masthead meta row */}
        <motion.div
          {...fade(0.1)}
          className="t-label col-span-12 flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4 text-muted"
        >
          <span>Portfolio — Vol. 01</span>
          <span className="hidden sm:inline">{profile.location}</span>
          <span className="flex items-center gap-2 text-ink">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </span>
        </motion.div>

        {/* Name */}
        <div className="col-span-12 mt-10 md:col-span-8 md:mt-16">
          <motion.p {...fade(0.25)} className="t-label mb-6 text-muted">
            {profile.title}
          </motion.p>
          <h1 className="t-display">
            <Line delay={0.3}>{first}</Line>
            <Line delay={0.42}>
              <em className="text-accent">{rest.join(" ")}</em>
            </Line>
          </h1>

          <motion.p {...fade(0.75)} className="t-lead mt-10 max-w-[34ch] text-ink md:mt-14">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.9)} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-primary">
              View my work <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in touch
            </a>
          </motion.div>

          <motion.ul {...fade(1)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Contact and social links">
            <li>
              <a href={`mailto:${profile.email}`} className="link-draw inline-flex items-center gap-2 text-[0.9375rem] text-muted hover:text-ink">
                <Mail className="size-4" strokeWidth={1.5} aria-hidden />
                {profile.email}
              </a>
            </li>
            {profile.socials.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-draw text-[0.9375rem] text-muted hover:text-ink">
                  {s.label}
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Portrait */}
        <motion.figure
          className="col-span-12 mt-16 sm:col-span-8 sm:col-start-3 md:col-span-4 md:col-start-9 md:mt-24"
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0%)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.3, delay: 0.45, ease }}
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, delay: 0.45, ease }}
            >
              <Image
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                fill
                preload
                sizes="(min-width: 768px) 30vw, (min-width: 640px) 66vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
          <figcaption className="t-label mt-3 flex justify-between text-muted">
            <span>Fig. 01</span>
            <span>{profile.name}</span>
          </figcaption>
        </motion.figure>

        <motion.a
          {...fade(1.2)}
          href="#about"
          className="t-label col-span-12 mt-20 hidden items-center gap-3 text-muted transition-colors hover:text-ink md:flex"
        >
          <ArrowDown className="size-4" strokeWidth={1.5} aria-hidden /> Scroll to read
        </motion.a>
      </div>
    </section>
  );
}
