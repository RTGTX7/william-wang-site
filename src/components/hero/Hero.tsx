"use client";

import { motion } from "motion/react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { site } from "@/data/site";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Immersive hero: staggered name reveal, roles line, intro, glass CTAs. */
export default function Hero() {
  const name = site.name.split("");
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
        className="mb-6 text-xs uppercase tracking-[0.42em] text-titanium"
      >
        Personal Digital Space
      </motion.p>

      <h1 className="flex flex-wrap justify-center gap-x-[0.06em] text-6xl font-semibold tracking-tight text-frost sm:text-7xl md:text-8xl">
        {name.map((ch, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 46, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.5 + i * 0.035, ease: EASE }}
            className="inline-block"
          >
            {ch === " " ? " " : ch}
          </motion.span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.15, ease: EASE }}
        className="mt-6 text-lg text-silver sm:text-xl"
      >
        {site.roles.join("  ·  ")}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.3, ease: EASE }}
        className="mt-4 max-w-xl text-sm leading-relaxed text-titanium sm:text-base"
      >
        {site.intro}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5, ease: EASE }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#projects"
          className="glass glass-edge rounded-full px-6 py-3 text-sm font-medium text-frost transition-transform duration-300 hover:scale-[1.03]"
        >
          Explore work
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full border border-white/12 px-6 py-3 text-sm text-silver transition-colors duration-300 hover:border-white/25 hover:text-frost"
        >
          <GithubIcon size={15} /> GitHub
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-silver/70"
      >
        <span className="text-[10px] uppercase tracking-[0.34em]">Scroll</span>
        <span className="relative h-8 w-px bg-white/25">
          <span className="scroll-cue-dot absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-silver" />
        </span>
      </motion.div>
    </section>
  );
}