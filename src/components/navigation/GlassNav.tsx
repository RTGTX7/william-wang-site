"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Mail } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { site } from "@/data/site";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#research", label: "Research" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

/** Floating glass navbar (Aceternity-style pill) that condenses on scroll. */
export default function GlassNav() {
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        className={`glass glass-edge flex items-center gap-1 rounded-full px-2 transition-all duration-500 ${
          condensed ? "py-1.5" : "py-2.5"
        }`}
        style={{ borderRadius: 999 }}
      >
        <a
          href="#top"
          className="px-3 text-sm font-semibold tracking-wide text-frost"
        >
          WW
        </a>
        <span className="mx-1 h-4 w-px bg-white/15" />
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="rounded-full px-3 py-1.5 text-sm text-silver transition-colors duration-300 hover:bg-white/10 hover:text-frost"
          >
            {l.label}
          </a>
        ))}
        <span className="mx-1 h-4 w-px bg-white/15" />
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="rounded-full p-2 text-silver transition-colors duration-300 hover:bg-white/10 hover:text-frost"
        >
          <GithubIcon size={16} />
        </a>
        {site.email && (
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="rounded-full p-2 text-silver transition-colors duration-300 hover:bg-white/10 hover:text-frost"
          >
            <Mail size={16} />
          </a>
        )}
      </nav>
    </motion.header>
  );
}