import ContactCard from "@/components/ContactCard";
import FeatureGrid from "@/components/FeatureGrid";
import Hero from "@/components/Hero";
import InsightTicker from "@/components/InsightTicker";
import Timeline from "@/components/Timeline";
import { features, insights, roadmap } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureGrid items={features} />
      <InsightTicker items={insights} />
      <section className="bg-slate-950">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-20 lg:flex-row">
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Every agent comes with observability baked in.
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Structured telemetry, qualitative narrative, and experiment
              lifecycle states in a single pane. Operators stay accountable,
              leadership stays aligned.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                {
                  title: "Dynamic Guardrails",
                  description:
                    "Adaptive constraints keep agents inside your brand, regulatory, and product bounds."
                },
                {
                  title: "Contextual Memory",
                  description:
                    "Long-lived vector memory with deterministic recall for any customer journey."
                },
                {
                  title: "Escalation Paths",
                  description:
                    "Humans get pinged with full narrative context and recommended resolution flows."
                },
                {
                  title: "Benchmarking",
                  description:
                    "Compare agent performance to human baselines across every initiative."
                }
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4"
                >
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="gradient-border relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 p-8">
              <h3 className="text-2xl font-semibold text-white">
                Launch plan snapshot
              </h3>
              <p className="mt-3 text-sm text-slate-300">
                We deploy in modular sprints with playbooks designed for your
                current tooling and team shape.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-slate-300">
                <li>
                  <span className="font-semibold text-white">Week 1</span> —
                  Rapid telemetry audit and agent runway mapping.
                </li>
                <li>
                  <span className="font-semibold text-white">Week 2</span> —
                  Stand up priority agent pods with baseline guardrails.
                </li>
                <li>
                  <span className="font-semibold text-white">Week 4</span> —
                  Activate experimentation fabric and human-in-the-loop reviews.
                </li>
                <li>
                  <span className="font-semibold text-white">Week 6</span> —
                  Roll out executive dashboard and nested KPI reporting.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Timeline items={roadmap} />
      <ContactCard />
    </>
  );
}
