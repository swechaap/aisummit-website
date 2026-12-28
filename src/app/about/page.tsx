import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
          Visakhapatnam · February 19–20
        </p>
        <h1 className="font-display text-4xl font-bold mb-4">
          About the Open Source AI Summit
        </h1>
        <p className="text-base text-ink leading-relaxed">
          <strong>Open Source AI Summit — Towards People-Centered AI</strong> is a gathering in
          Visakhapatnam dedicated to keeping artificial intelligence transparent, locally
          governed, and useful to everyday people.
        </p>
      </div>

      <section className="border-[1.5px] border-ink bg-yellow p-6 space-y-2">
        <h2 className="font-display text-xl font-bold">Why Fully Open Source?</h2>
        <p className="text-sm text-ink/90 leading-relaxed">
          When models, training code, and datasets remain closed, communities cannot inspect
          biases, protect their languages, or run tools on local hardware. Our summit champions
          full-stack openness so students, farmers, health workers, and researchers can build and
          audit AI together.
        </p>
      </section>

      <section className="border-[1.5px] border-ink bg-white p-6 space-y-3">
        <h2 className="font-display text-xl font-bold">Run-Up Activities in Vizag</h2>
        <ul className="list-disc pl-5 text-sm text-graphite space-y-1.5">
          <li><strong>Regional Outreach:</strong> Community and technical talks in and around Visakhapatnam.</li>
          <li><strong>RTIH Hackathon:</strong> Collaborative build challenge for offline-capable, open civic AI.</li>
          <li><strong>Open Call for Proposals:</strong> Inviting talks, workshops, pitches, and community stalls.</li>
          <li><strong>Networking Dinner:</strong> Dedicated gathering for stakeholders, partners, and speakers.</li>
        </ul>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link href="/programme" className="btn-red text-sm">
          Explore Programme
        </Link>
        <Link href="/contact" className="btn-outline text-sm">
          Contact Organizers
        </Link>
      </div>
    </div>
  );
}
