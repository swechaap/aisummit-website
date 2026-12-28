"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ANNOUNCEMENTS } from "@/data/summit-data";
import { subscribeNewsletter } from "@/lib/frappe-client";

const CATEGORIES = ["All", "CFP", "Hackathon", "Outreach"];

export default function AnnouncementsPage() {
  const [filter, setFilter] = useState("All");
  const [email, setEmail] = useState("");
  const [subMessage, setSubMessage] = useState("");

  const items = ANNOUNCEMENTS.filter((a) => filter === "All" || a.category === filter);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await subscribeNewsletter(email);
    setSubMessage(res.message);
    setEmail("");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
        Visakhapatnam · Updates
      </p>
      <h1 className="font-display text-4xl font-bold mb-3">Announcements</h1>
      <p className="text-graphite mb-8">
        Official updates on the Call for Proposals, RTIH Hackathon, Regional Outreach, and summit
        logistics.
      </p>

      <div className="flex flex-wrap gap-3 border-b border-ink pb-4 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 text-sm font-medium border border-ink cursor-pointer ${
              filter === cat ? "bg-yellow font-semibold" : "bg-white hover:bg-cream"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-5 mb-14">
        {items.map((item) => (
          <article
            key={item.slug}
            className={`border-[1.5px] border-ink bg-white p-6 ${
              item.pinned ? "border-l-4 border-l-yellow" : ""
            }`}
          >
            <div className="flex items-center gap-3 font-mono text-xs text-graphite mb-2">
              <span>{item.date}</span>
              <span>·</span>
              <span className="text-red font-semibold">{item.category}</span>
            </div>
            <h2 className="font-display text-xl font-bold mb-2">{item.title}</h2>
            <p className="text-sm text-graphite leading-relaxed mb-4">{item.excerpt}</p>
            <Link
              href={`/announcements/${item.slug}`}
              className="font-mono text-xs underline hover:text-red"
            >
              Read full announcement →
            </Link>
          </article>
        ))}
      </div>

      {/* Newsletter Strip */}
      <section className="border-[1.5px] border-ink bg-cream p-6">
        <h2 className="font-display text-xl font-bold mb-2">Subscribe to Updates</h2>
        <p className="text-sm text-graphite mb-4">
          Receive schedule drops and CFP reminders—no spam, no third-party tracking.
        </p>
        {subMessage ? (
          <p className="text-sm font-medium text-ink bg-yellow inline-block px-3 py-2 border border-ink">
            {subMessage}
          </p>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.org"
              className="flex-1 border border-ink px-3 py-2 text-sm bg-white"
            />
            <button type="submit" className="btn-red text-sm">
              Subscribe
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
