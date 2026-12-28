import Link from "next/link";
import { notFound } from "next/navigation";
import { ANNOUNCEMENTS } from "@/data/summit-data";

export function generateStaticParams() {
  return ANNOUNCEMENTS.map((a) => ({ slug: a.slug }));
}

export default async function AnnouncementDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = ANNOUNCEMENTS.find((a) => a.slug === slug);
  if (!item) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <Link href="/announcements" className="font-mono text-xs underline hover:text-red">
        ← Back to Announcements
      </Link>
      <div className="mt-6 border-[1.5px] border-ink bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3 font-mono text-xs text-graphite mb-3">
          <span>{item.date}</span>
          <span>·</span>
          <span className="text-red font-semibold">{item.category}</span>
        </div>
        <h1 className="font-display text-3xl font-bold mb-4">{item.title}</h1>
        <p className="text-base text-ink leading-relaxed mb-6">{item.body}</p>
        <div className="flex flex-wrap gap-3 pt-4 border-t border-rule">
          <Link href="/register" className="btn-red text-sm">
            Register for Vizag
          </Link>
          <Link href="/cfp" className="btn-outline text-sm">
            Submit Proposal
          </Link>
        </div>
      </div>
    </div>
  );
}
