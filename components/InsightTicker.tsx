"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Insight } from "@/lib/data";

type InsightTickerProps = {
  items: Insight[];
};

export default function InsightTicker({ items }: InsightTickerProps) {
  return (
    <section className="border-y border-slate-800 bg-slate-950/60">
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 overflow-hidden px-6 py-14">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Field notes from the agent frontier
          </h2>
          <Link
            href="/insights"
            className="text-sm font-semibold text-slate-300 transition hover:text-white"
          >
            View all
          </Link>
        </div>
        <motion.div
          className="flex gap-4"
          initial={{ x: 0 }}
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        >
          {[...items, ...items].map((insight, index) => (
            <article
              key={`${insight.id}-${index}`}
              className="min-w-[320px] rounded-2xl border border-slate-800 bg-slate-900/60 px-6 py-5"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-slate-400">
                <time dateTime={insight.publishedAt}>
                  {new Date(insight.publishedAt).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric"
                  })}
                </time>
                <span>{insight.readingTime}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {insight.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300">{insight.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {insight.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
