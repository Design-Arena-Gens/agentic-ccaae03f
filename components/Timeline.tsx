"use client";

import { motion } from "framer-motion";

type TimelineItem = {
  quarter: string;
  headline: string;
  detail: string;
};

type TimelineProps = {
  items: TimelineItem[];
};

export default function Timeline({ items }: TimelineProps) {
  return (
    <section className="bg-slate-950">
      <div className="mx-auto w-full max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Roadmap snapshots
        </h2>
        <p className="mt-3 text-lg text-slate-300">
          We ship agentic capabilities in predictable, auditable increments to
          keep governances in lockstep with experimentation speed.
        </p>
        <div className="mt-12 border-l border-slate-800">
          {items.map((item, index) => (
            <motion.div
              key={item.quarter}
              className="relative ml-8 pb-10"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="absolute -left-8 top-1 flex items-center justify-center rounded-full border border-primary/40 bg-slate-950 p-2 text-xs font-semibold text-primary">
                {item.quarter}
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                <h3 className="text-xl font-semibold text-white">
                  {item.headline}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
