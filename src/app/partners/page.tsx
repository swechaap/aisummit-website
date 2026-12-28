import Link from "next/link";
import { PARTNER_GROUPS } from "@/data/summit-data";

export default function PartnersPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
        Ecosystem
      </p>
      <h1 className="font-display text-4xl font-bold mb-3">Collaborators &amp; Sponsors</h1>
      <p className="text-graphite max-w-2xl mb-10">
        The summit brings together public institutions, research and policy organizations,
        developer communities, and academic bodies.
      </p>

      <div className="space-y-8 mb-12">
        {PARTNER_GROUPS.map((group) => (
          <section key={group.category} className="border-[1.5px] border-ink bg-white p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-4">
              {group.category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="border border-rule bg-paper px-4 py-3 flex items-center justify-between gap-2"
                >
                  <span className="font-display font-semibold text-sm">{item.name}</span>
                  {item.status !== "Listed" && (
                    <span className="font-mono text-[11px] text-graphite">{item.status}</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="border-[1.5px] border-ink bg-yellow p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold mb-1">Collaborate With Us</h2>
          <p className="text-sm text-ink/90">
            Interested in sponsoring, hosting a community stall, or supporting the RTIH Hackathon?
          </p>
        </div>
        <Link href="/get-involved/organizations" className="btn-outline shrink-0">
          Organization Inquiry →
        </Link>
      </div>
    </div>
  );
}
