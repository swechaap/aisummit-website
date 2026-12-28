import Link from "next/link";

export default function RulesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
          Summit Charter
        </p>
        <h1 className="font-display text-4xl font-bold mb-3">Rules &amp; Guidelines</h1>
        <p className="text-graphite leading-relaxed">
          The Open Source AI Summit in Visakhapatnam is built on transparency, public utility,
          and community dignity. All sessions, stalls, and hackathon entries follow these
          principles.
        </p>
      </div>

      <section className="border-[1.5px] border-ink bg-white p-6 space-y-3">
        <h2 className="font-display text-2xl font-bold">1. Fully Open Source Mandate</h2>
        <p className="text-sm text-graphite leading-relaxed">
          Themes and CFP submissions must align with <strong>fully open-source AI</strong>:
        </p>
        <ul className="list-disc pl-5 text-sm space-y-1.5 text-ink">
          <li><strong>Open Training &amp; Inference Code:</strong> Released under OSI-approved licenses.</li>
          <li><strong>Open Datasets:</strong> Publicly documented provenance, contributor attribution, and consent.</li>
          <li><strong>Open Architecture &amp; Evaluation:</strong> Reproducible methodology and honest benchmarks.</li>
          <li><strong>Open Model Weights:</strong> Freely downloadable and modifiable without restrictive clauses.</li>
        </ul>
        <p className="text-xs text-graphite pt-2">
          Proprietary black-box API demos are not accepted as technical talks, though critical
          analyses of closed systems are welcome in Governance and Safety sessions.
        </p>
      </section>

      <section className="border-[1.5px] border-ink bg-white p-6 space-y-3">
        <h2 className="font-display text-2xl font-bold">2. Rights, Consent &amp; Dignity</h2>
        <ul className="list-disc pl-5 text-sm space-y-1.5 text-ink">
          <li>No talks or stalls promoting invasive workplace surveillance or opaque automated welfare exclusions.</li>
          <li>Community and regional-language datasets must respect contributor consent and attribution.</li>
          <li>Ecological impact and hardware accessibility should be stated honestly.</li>
        </ul>
      </section>

      <section id="privacy" className="border-[1.5px] border-ink bg-white p-6 space-y-3">
        <h2 className="font-display text-2xl font-bold">3. Code of Conduct &amp; Open Publishing</h2>
        <p className="text-sm text-graphite leading-relaxed">
          We are committed to a harassment-free, welcoming environment for everyone regardless of
          background, language, or technical experience. Slides and recordings are published openly
          under <strong>CC BY-SA 4.0</strong> unless a speaker requests an opt-out for
          sensitivity.
        </p>
        <div className="pt-2">
          <Link href="/cfp" className="btn-red text-sm">
            Proceed to Call for Proposals →
          </Link>
        </div>
      </section>
    </div>
  );
}
