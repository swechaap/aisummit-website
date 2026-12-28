"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { SPEAKERS, CORE_TRACKS } from "@/data/summit-data";
import { SpeakerVoiceSvg } from "@/components/TrackAndSpeakerSvgs";

export default function SpeakersPage() {
  const [roleFilter, setRoleFilter] = useState("All");
  const [trackFilter, setTrackFilter] = useState("All");
  const [selected, setSelected] = useState<(typeof SPEAKERS)[number] | null>(null);

  const filtered = SPEAKERS.filter((sp) => {
    if (roleFilter !== "All" && sp.role !== roleFilter) return false;
    if (trackFilter !== "All" && sp.track !== trackFilter) return false;
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
        Visakhapatnam · February 19–20
      </p>
      <h1 className="font-display text-4xl font-bold mb-3">Speakers &amp; Guests</h1>
      <p className="text-graphite max-w-2xl mb-8">
        Practitioners, educators, researchers, and community organizers sharing open-source AI
        work in Vizag.
      </p>

      <div className="flex flex-wrap gap-3 mb-8">
        <select
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="border border-ink bg-white px-3 py-2 text-sm"
        >
          <option value="All">All Roles</option>
          <option value="Speaker">Speaker</option>
          <option value="Panelist">Panelist</option>
          <option value="Workshop Lead">Workshop Lead</option>
          <option value="Mentor">Mentor</option>
        </select>

        <select
          aria-label="Filter by track"
          value={trackFilter}
          onChange={(e) => setTrackFilter(e.target.value)}
          className="border border-ink bg-white px-3 py-2 text-sm"
        >
          <option value="All">All Tracks</option>
          {CORE_TRACKS.map((t) => (
            <option key={t.id} value={t.title}>
              {t.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((sp, idx) => (
          <button
            key={sp.id}
            type="button"
            onClick={() => setSelected(sp)}
            className="ink-card p-4 text-left cursor-pointer flex flex-col justify-between gap-4"
          >
            <div>
              <div className="mb-3">
                <SpeakerVoiceSvg index={idx} />
              </div>
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <h2 className="font-display text-lg font-bold">{sp.name}</h2>
                <span className="font-mono text-xs text-red shrink-0">{sp.role}</span>
              </div>
              <p className="text-xs text-graphite mb-2">{sp.affiliation}</p>
              <p className="text-sm font-medium text-ink">{sp.talkTitle}</p>
            </div>
            <p className="font-mono text-xs text-graphite border-t border-rule pt-2">
              {sp.track} · {sp.language}
            </p>
          </button>
        ))}
      </div>

      {/* Slide-over Drawer */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-ink/40 flex justify-end"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md bg-paper border-l-[1.5px] border-ink p-6 sm:p-8 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-ink pb-4 mb-5">
              <span className="font-mono text-xs text-red font-semibold">{selected.role}</span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close speaker details"
                className="p-1.5 border border-ink bg-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h2 className="font-display text-2xl font-bold mb-1">{selected.name}</h2>
            <p className="text-sm text-graphite mb-4">{selected.affiliation}</p>
            <div className="bg-yellow border border-ink p-4 mb-5">
              <p className="font-mono text-xs mb-1">{selected.track}</p>
              <p className="font-display font-bold text-base">{selected.talkTitle}</p>
            </div>
            <p className="text-sm text-ink leading-relaxed mb-6">{selected.bio}</p>
            <a
              href={selected.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline text-sm"
            >
              View Open Repository →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
