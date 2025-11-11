"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="absolute inset-0 -z-10 opacity-40">
        <div className="absolute inset-x-0 top-20 mx-auto h-64 w-[40rem] rounded-full bg-primary blur-[140px]" />
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-6 py-24 text-center sm:py-32">
        <motion.span
          className="rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-slate-300"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Operating system for agentic teams
        </motion.span>
        <motion.h1
          className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Orchestrate autonomous product squads with human-grade intuition.
        </motion.h1>
        <motion.p
          className="max-w-2xl text-lg text-slate-300 sm:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Agentic Studio connects experimentation, analytics, and delivery
          through a single, adaptive agent network that keeps teams focused on
          what compounds.
        </motion.p>
        <motion.div
          className="flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link
            href="/#contact"
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/40"
          >
            Request a synthesis
          </Link>
          <Link
            href="/insights"
            className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-500 hover:-translate-y-0.5"
          >
            Explore insights
          </Link>
        </motion.div>
        <motion.dl
          className="grid w-full grid-cols-1 gap-6 border-t border-slate-800 pt-8 text-left sm:grid-cols-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          {[
            { label: "Average lift", value: "18.4%" },
            { label: "Time to agent impact", value: "14 days" },
            { label: "Human escalation rate", value: "3.8%" }
          ].map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-slate-800/60 bg-slate-900/40 px-6 py-5">
              <dt className="text-xs uppercase tracking-widest text-slate-400">
                {metric.label}
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-white">
                {metric.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
