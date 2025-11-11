import Timeline from "@/components/Timeline";
import { roadmap } from "@/lib/data";

export const metadata = {
  title: "Roadmap | Agentic Studio"
};

const milestones = [
  {
    title: "Agent console v2",
    status: "Now shipping",
    detail:
      "Live monitoring cockpit with replayable sessions, agent override, and automated RCA suggestions."
  },
  {
    title: "Signal fabric",
    status: "Beta",
    detail:
      "Unified event bus connecting data warehouse, experimentation, and in-flight agent decisions."
  },
  {
    title: "Benchmark index",
    status: "In discovery",
    detail:
      "Performance index benchmarking your stack against peer cohorts for C-suite alignment."
  }
];

export default function RoadmapPage() {
  return (
    <div className="bg-slate-950">
      <div className="mx-auto w-full max-w-5xl px-6 py-20">
        <div className="border-b border-slate-800 pb-8">
          <h1 className="text-4xl font-semibold text-white">Roadmap</h1>
          <p className="mt-3 text-lg text-slate-300">
            Transparent delivery windows so your exec team can plan with
            confidence.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {milestones.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <span className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-300">
                {item.status}
              </span>
              <h2 className="mt-3 text-xl font-semibold text-white">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>
        <Timeline items={roadmap} />
      </div>
    </div>
  );
}
