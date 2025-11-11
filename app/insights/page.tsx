import Link from "next/link";
import { insights } from "@/lib/data";

export const metadata = {
  title: "Insights | Agentic Studio"
};

export default function InsightsPage() {
  return (
    <div className="bg-slate-950">
      <div className="mx-auto w-full max-w-5xl px-6 py-20">
        <div className="flex flex-col gap-4 border-b border-slate-800 pb-10">
          <h1 className="text-4xl font-semibold text-white">Insights</h1>
          <p className="text-lg text-slate-300">
            Essays, teardown notes, and operational playbooks for agentic orgs.
          </p>
        </div>
        <div className="mt-10 space-y-6">
          {insights.map((insight) => (
            <article
              key={insight.id}
              className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8 transition hover:border-slate-600"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <time
                    dateTime={insight.publishedAt}
                    className="text-xs uppercase tracking-widest text-slate-400"
                  >
                    {new Date(insight.publishedAt).toLocaleDateString(undefined, {
                      month: "long",
                      day: "numeric",
                      year: "numeric"
                    })}
                  </time>
                  <h2 className="mt-2 text-2xl font-semibold text-white">
                    {insight.title}
                  </h2>
                </div>
                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-300">
                  {insight.readingTime}
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-300">{insight.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {insight.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href="#"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
              >
                Read synthesis
                <span aria-hidden>→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
