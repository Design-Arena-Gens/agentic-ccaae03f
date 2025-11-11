export const metadata = {
  title: "Privacy | Agentic Studio"
};

const sections = [
  {
    title: "Data collection",
    body:
      "We collect only the telemetry required to operate and improve our agentic platform. This includes contact details, usage analytics, and optional experimentation data feeds. Sensitive fields are encrypted at rest and in motion."
  },
  {
    title: "Use of information",
    body:
      "Information powers personalized onboarding, product improvements, and customer communications. We never sell data. Access is limited to cleared operators with audit trails enforced through policy lattice."
  },
  {
    title: "Retention & deletion",
    body:
      "Telemetry is retained for 12 months unless a faster lifecycle is contractually defined. You may request deletion at any time and we will confirm removal within 14 business days."
  }
];

export default function PrivacyPage() {
  return (
    <div className="bg-slate-950">
      <div className="mx-auto w-full max-w-4xl px-6 py-20">
        <h1 className="text-4xl font-semibold text-white">Privacy policy</h1>
        <p className="mt-4 text-lg text-slate-300">
          We design every agent workflow with privacy-first principles,
          encryption defaults, and human oversight.
        </p>
        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h2 className="text-2xl font-semibold text-white">
                {section.title}
              </h2>
              <p className="mt-3 text-sm text-slate-300">{section.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 text-xs text-slate-400">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}
