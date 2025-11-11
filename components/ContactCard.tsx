"use client";

import { useState } from "react";

type FormState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success" }
  | { status: "error"; message: string };

const initialState: FormState = { status: "idle" };

export default function ContactCard() {
  const [state, setState] = useState<FormState>(initialState);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    setState({ status: "loading" });

    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      focus: form.get("focus"),
      message: form.get("message")
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message ?? "Unable to submit inquiry.");
      }
      setState({ status: "success" });
      event.currentTarget.reset();
    } catch (error) {
      setState({
        status: "error",
        message:
          error instanceof Error ? error.message : "Unexpected error occurred."
      });
    }
  }

  return (
    <section id="contact" className="bg-slate-950">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-20 lg:flex-row">
        <div className="lg:w-2/5">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Ready to orchestrate your agentic OS?
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Tell us about your product velocity goals and we will ship a custom
            synthesis within 48 hours.
          </p>
          <ul className="mt-6 space-y-4 text-sm text-slate-300">
            <li>• Deep-dive on current experimentation pipeline.</li>
            <li>• Agent topology recommendation tailored to your org chart.</li>
            <li>• 90-day activation scorecard aligned to milestones.</li>
          </ul>
        </div>
        <div className="lg:w-3/5">
          <form
            onSubmit={handleSubmit}
            className="gradient-border relative space-y-5 rounded-3xl border border-slate-800 bg-slate-900/40 p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col text-sm text-slate-300">
                Name
                <input
                  className="mt-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  name="name"
                  placeholder="Ari Core"
                  required
                />
              </label>
              <label className="flex flex-col text-sm text-slate-300">
                Work Email
                <input
                  className="mt-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  type="email"
                  name="email"
                  placeholder="ari@corelabs.com"
                  required
                />
              </label>
            </div>
            <label className="flex flex-col text-sm text-slate-300">
              Primary Focus
              <select
                name="focus"
                className="mt-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="orchestration">Agent orchestration</option>
                <option value="experimentation">Experiment automation</option>
                <option value="insights">Insight streaming</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label className="flex flex-col text-sm text-slate-300">
              Message
              <textarea
                className="mt-2 min-h-[120px] resize-y rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                name="message"
                placeholder="Give us context on your product surface, KPIs, and constraints."
                required
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={state.status === "loading"}
            >
              {state.status === "loading" ? "Sending..." : "Send synthesis request"}
            </button>
            {state.status === "success" && (
              <p className="text-sm font-medium text-emerald-400">
                Request received. We will reach out shortly.
              </p>
            )}
            {state.status === "error" && (
              <p className="text-sm font-medium text-rose-400">{state.message}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
