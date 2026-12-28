"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Bookmark, Printer, Calendar } from "lucide-react";
import { FormatVignette } from "@/components/CalendarArtworks";
import {
  SCHEDULE_SESSIONS,
  PROGRAMME_FORMATS,
  CORE_TRACKS,
} from "@/data/summit-data";

type TabKey = "schedule" | "glossary" | "tracks";

function ProgrammeContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as TabKey) || "schedule";
  const [tab, setTab] = useState<TabKey>(initialTab);
  const [dayFilter, setDayFilter] = useState<string>("All");
  const [trackFilter, setTrackFilter] = useState<string>("All");
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("aisummit_saved_sessions");
    if (stored) {
      try {
        setSavedIds(JSON.parse(stored));
      } catch {
        // ignore malformed localStorage
      }
    }
  }, []);

  const toggleSave = (id: string) => {
    const next = savedIds.includes(id)
      ? savedIds.filter((item) => item !== id)
      : [...savedIds, id];
    setSavedIds(next);
    localStorage.setItem("aisummit_saved_sessions", JSON.stringify(next));
  };

  const filteredSessions = SCHEDULE_SESSIONS.filter((s) => {
    if (dayFilter !== "All" && s.day !== dayFilter) return false;
    if (trackFilter !== "All" && s.track !== trackFilter) return false;
    return true;
  });

  const downloadIcs = () => {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Open Source AI Summit Vizag//EN",
      "BEGIN:VEVENT",
      "SUMMARY:Open Source AI Summit — Visakhapatnam",
      "DTSTART;VALUE=DATE:20270219",
      "DTEND;VALUE=DATE:20270221",
      "LOCATION:Visakhapatnam",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([lines], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vizag-opensource-ai-summit.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-red font-semibold mb-2">
          Visakhapatnam · February 19–20
        </p>
        <h1 className="font-display text-4xl font-bold mb-3">
          Programme, Glossary &amp; Tracks
        </h1>
        <p className="text-graphite max-w-2xl">
          Explore the Vizag schedule, understand our 9 session formats through everyday people
          stories, and browse the 4 core operational tracks.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-6 border-b border-ink mb-8 no-print" role="tablist">
        {(
          [
            { key: "schedule", label: "Vizag Schedule" },
            { key: "glossary", label: "Programme Glossary (9 Formats)" },
            { key: "tracks", label: "4 Core Tracks" },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={tab === item.key}
            onClick={() => setTab(item.key)}
            className={`relative pb-3 text-sm sm:text-base font-display font-semibold cursor-pointer ${
              tab === item.key ? "text-ink" : "text-graphite hover:text-ink"
            }`}
          >
            {item.label}
            {tab === item.key && (
              <motion.span
                layoutId="programme-tab-line"
                className="absolute left-0 right-0 bottom-0 h-[3px] bg-red"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab A: Schedule */}
      {tab === "schedule" && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 no-print">
            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filter by day"
                value={dayFilter}
                onChange={(e) => setDayFilter(e.target.value)}
                className="border border-ink bg-white px-3 py-2 text-sm"
              >
                <option value="All">All Days (Feb 19–20)</option>
                <option value="Day 1 · Feb 19">Day 1 · Feb 19</option>
                <option value="Day 2 · Feb 20">Day 2 · Feb 20</option>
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

            <div className="flex items-center gap-3">
              <button type="button" onClick={downloadIcs} className="btn-outline text-xs py-2 px-3">
                <Calendar className="w-3.5 h-3.5" /> Export .ics
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-outline text-xs py-2 px-3"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredSessions.map((session) => {
              const saved = savedIds.includes(session.id);
              return (
                <div
                  key={session.id}
                  className="border-[1.5px] border-ink bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-graphite">
                      <span className="text-red font-semibold">{session.day}</span>
                      <span>·</span>
                      <span>{session.time}</span>
                      <span>·</span>
                      <span>{session.room}</span>
                      <span>·</span>
                      <span>{session.format}</span>
                    </div>
                    <h2 className="font-display text-lg font-bold">{session.title}</h2>
                    <p className="text-sm text-graphite">
                      {session.speakers} — <span className="text-ink font-medium">{session.track}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSave(session.id)}
                    className={`no-print self-start md:self-center inline-flex items-center gap-2 border border-ink px-3 py-2 text-xs font-medium cursor-pointer ${
                      saved ? "bg-yellow text-ink" : "bg-paper hover:bg-cream"
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    {saved ? "Saved" : "Save"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab B: Programme Glossary (9 Formats — Granular Human Vignettes, Zero Badges) */}
      {tab === "glossary" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMME_FORMATS.map((fmt, idx) => (
            <article key={fmt.id} className="ink-card p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-3 mb-4 border-b border-rule pb-3">
                  <div>
                    <span className="font-mono text-xs text-red font-semibold">{fmt.duration}</span>
                    <h2 className="font-display text-lg font-bold mt-0.5">{fmt.title}</h2>
                  </div>
                  <FormatVignette index={idx} />
                </div>
                <p className="text-sm text-ink leading-relaxed mb-3">{fmt.vignette}</p>
              </div>
              <p className="text-xs text-graphite border-t border-rule pt-2">{fmt.note}</p>
            </article>
          ))}
        </div>
      )}

      {/* Tab C: 4 Core Tracks */}
      {tab === "tracks" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_TRACKS.map((track) => (
            <div key={track.id} className="border-[1.5px] border-ink bg-white p-6">
              <p className="font-mono text-xs text-red font-semibold mb-1">Track {track.number}</p>
              <h2 className="font-display text-2xl font-bold mb-3">{track.title}</h2>
              <p className="text-sm text-graphite leading-relaxed">{track.summary}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProgrammePage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto px-4 py-12">Loading programme...</div>}>
      <ProgrammeContent />
    </Suspense>
  );
}
