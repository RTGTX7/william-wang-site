"use client";

import GlassCard from "@/components/glass/GlassCard";
import { site } from "@/data/site";
import { Brain, Cpu, Compass, FlaskConical } from "lucide-react";

const CARDS = [
  {
    icon: Brain,
    title: "Identity",
    body: "Researcher and engineer working across intelligent systems — from driving policies to local LLM tooling.",
  },
  {
    icon: FlaskConical,
    title: "Research",
    body: "Reinforcement learning for autonomous driving, interpretability, transfer and federated learning.",
  },
  {
    icon: Cpu,
    title: "Engineering",
    body: "Python, PyTorch, JAX, CUDA and C++ — shipped as terminals, web apps and paper-grade pipelines.",
  },
  {
    icon: Compass,
    title: "Focus",
    body: "Building systems that stay legible to humans: interpretable policies, human prose, honest dashboards.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative mx-auto max-w-5xl px-6 py-32">
      <p className="mb-3 text-xs uppercase tracking-[0.42em] text-titanium">About</p>
      <h2 className="mb-12 text-4xl font-semibold tracking-tight text-frost sm:text-5xl">
        A digital space, not a résumé.
      </h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {CARDS.map((c, i) => (
          <GlassCard key={c.title} delay={i * 0.1} className="p-7" tilt>
            <c.icon size={22} className="mb-4 text-silver" strokeWidth={1.6} />
            <h3 className="mb-2 text-lg font-medium text-frost">{c.title}</h3>
            <p className="text-sm leading-relaxed text-titanium">{c.body}</p>
          </GlassCard>
        ))}
      </div>
      <p className="mt-10 text-sm text-titanium">
        Currently: {site.skills.slice(0, 4).join(" / ")} and beyond.
      </p>
    </section>
  );
}