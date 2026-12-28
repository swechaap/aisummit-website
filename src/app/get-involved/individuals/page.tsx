import Link from "next/link";

const PERSONAS = [
  {
    title: "Students & First-Timers",
    desc: "Attend sessions, volunteer with the Vizag organizing team, join the RTIH Hackathon, or pitch a grassroots idea.",
    actions: [
      { label: "Register", href: "/register" },
      { label: "Volunteer", href: "/get-involved" },
    ],
  },
  {
    title: "Farmers, Workers, Teachers & Civic Folks",
    desc: "Share real-world challenges from classrooms, fields, clinics, and workplaces, and explore Community Stalls.",
    actions: [
      { label: "Register", href: "/register" },
      { label: "View Programme", href: "/programme" },
    ],
  },
  {
    title: "Developers & Tinkerers",
    desc: "Lead a hands-on workshop, demonstrate a CPU-friendly model, or contribute to open regional-language datasets.",
    actions: [
      { label: "Submit Workshop", href: "/cfp" },
      { label: "Read Rules", href: "/rules" },
    ],
  },
  {
    title: "Researchers & Policy Voices",
    desc: "Submit a talk or panel on open governance, dataset provenance, algorithmic accountability, and digital rights.",
    actions: [
      { label: "Submit Talk / Panel", href: "/cfp" },
      { label: "View Tracks", href: "/programme?tab=tracks" },
    ],
  },
];

export default function IndividualsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
        Get Involved · Individuals
      </p>
      <h1 className="font-display text-4xl font-bold mb-3">For Individuals</h1>
      <p className="text-graphite max-w-2xl mb-10">
        You do not need to be an AI specialist to participate. Find the pathway that fits your
        work and curiosity.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PERSONAS.map((p) => (
          <div key={p.title} className="ink-card p-6 flex flex-col justify-between gap-5">
            <div>
              <h2 className="font-display text-xl font-bold mb-2">{p.title}</h2>
              <p className="text-sm text-graphite leading-relaxed">{p.desc}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {p.actions.map((act, idx) => (
                <Link
                  key={act.label}
                  href={act.href}
                  className={idx === 0 ? "btn-red text-xs py-2 px-4" : "btn-outline text-xs py-2 px-4"}
                >
                  {act.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
