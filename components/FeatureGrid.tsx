"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";
import type { Feature } from "@/lib/data";

type FeatureGridProps = {
  items: Feature[];
};

export default function FeatureGrid({ items }: FeatureGridProps) {
  return (
    <section className="bg-slate-950">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-[0.6fr,0.4fr] sm:gap-8">
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Launch new operating muscles without adding headcount.
            </h2>
          </div>
          <p className="text-lg text-slate-300">
            Every module comes production ready—instrumented, validated, and
            controlled. Start with orchestration, experimentation, or insight
            streaming and expand from there.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((feature, index) => (
            <motion.article
              key={feature.title}
              className={clsx(
                "gradient-border relative overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-900/40 p-6",
                index === 0 && "md:col-span-1"
              )}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <div className="relative z-10 flex h-full flex-col">
                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm text-slate-300">
                  {feature.description}
                </p>
                <dl className="mt-6 grid flex-1 grid-cols-2 gap-3 text-sm text-slate-300">
                  {feature.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-lg border border-slate-800/60 bg-slate-900/60 px-4 py-3"
                    >
                      <dt className="text-[10px] uppercase tracking-widest text-slate-400">
                        {metric.label}
                      </dt>
                      <dd className="mt-1 text-base font-semibold text-white">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <motion.div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/40 blur-3xl"
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
