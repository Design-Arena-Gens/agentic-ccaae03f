export const metadata = {
  title: "Terms | Agentic Studio"
};

const clauses = [
  {
    title: "License",
    detail:
      "We grant a non-exclusive, non-transferable license to operate Agentic Studio within your organization for the subscription term."
  },
  {
    title: "Uptime",
    detail:
      "We target 99.5% uptime monthly. Credits are issued when availability falls below the threshold due to platform faults."
  },
  {
    title: "Support",
    detail:
      "Enterprise plans include 24/7 incident response with a four-hour first response commitment."
  },
  {
    title: "Security",
    detail:
      "All components undergo continuous penetration testing, and we maintain SOC2 Type II controls with annual audits."
  }
];

export default function TermsPage() {
  return (
    <div className="bg-slate-950">
      <div className="mx-auto w-full max-w-4xl px-6 py-20">
        <h1 className="text-4xl font-semibold text-white">Terms of service</h1>
        <div className="mt-10 space-y-6 text-sm text-slate-300">
          {clauses.map((clause) => (
            <section
              key={clause.title}
              className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h2 className="text-xl font-semibold text-white">
                {clause.title}
              </h2>
              <p className="mt-3">{clause.detail}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 text-xs text-slate-400">
          Effective date: {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}
