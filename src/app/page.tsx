import Link from "next/link";
import { VizagMotionHero } from "@/components/VizagMotionHero";
import { OpennessHorizon, SlidingTracks } from "@/components/CoastalThemeDeck";
import { HorizontalThemeSlideshow } from "@/components/HorizontalThemeSlideshow";
import { AnnouncementMarquee } from "@/components/HomeMotionBands";
import { SpeakerVoiceSvg } from "@/components/TrackAndSpeakerSvgs";
import { MotionReveal } from "@/components/MotionReveal";
import {
  CalendarBookSvg,
  CalendarAntennaSvg,
} from "@/components/svg/CalendarMotifs";
import {
  AiBotAssistantGroup,
  CoastalBoatGroup,
  SolarNodeGroup,
} from "@/components/svg/InteractiveStoryGroups";
import { ANNOUNCEMENTS, SPEAKERS, PARTNER_GROUPS } from "@/data/summit-data";

export default function HomePage() {
  return (
    <div>
      {/* 1. Lively Calendar-Landscape & Vizag Coastline Hero */}
      <VizagMotionHero />

      {/* 2. Continuous Announcements Ticker */}
      <AnnouncementMarquee />

      {/* 3. Openness Horizon */}
      <OpennessHorizon />

      {/* 4. Horizontal Auto-Sliding Themes Slideshow */}
      <HorizontalThemeSlideshow />

      {/* 5. Parallel Sliding Core Talk Tracks with Track SVGs */}
      <SlidingTracks />

      {/* 5b. Interactive Mouse-Reactive Community Story Groups */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t border-rule">
        <div className="mb-6">
          <p className="font-mono text-xs text-red font-semibold mb-1">Interactive Stories</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Explore Everyday Use Cases
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <AiBotAssistantGroup />
          <CoastalBoatGroup />
          <SolarNodeGroup />
        </div>
      </section>

      {/* Hidden for now: <RoadToVizagTimeline /> */}

      {/* 6. Full-Width Horizontal Speakers & Guests List with Larger Speaker Photos */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 border-t border-rule">
        <div className="flex items-baseline justify-between mb-8 pb-2 border-b border-ink">
          <div>
            <p className="font-mono text-xs text-red font-semibold mb-1">Voices</p>
            <h2 className="font-display text-3xl font-bold">Speakers &amp; Guests</h2>
          </div>
          <Link href="/speakers" className="text-xs sm:text-sm font-medium underline hover:text-red">
            View all speakers
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPEAKERS.map((sp, idx) => (
            <MotionReveal key={sp.id} delay={idx * 0.07}>
              <Link href="/speakers" className="group flex flex-col gap-3">
                <SpeakerVoiceSvg index={idx} />
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display font-bold text-lg group-hover:underline">
                      {sp.name}
                    </h3>
                    <span className="font-mono text-xs text-red shrink-0">{sp.role}</span>
                  </div>
                  <p className="text-xs text-graphite mb-1">{sp.affiliation}</p>
                  <p className="text-sm font-medium text-ink leading-snug">{sp.talkTitle}</p>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* 7. Full-Width Latest Announcements */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t border-rule">
        <div className="flex items-baseline justify-between mb-8 pb-2 border-b border-ink">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">Latest Announcements</h2>
          <Link href="/announcements" className="text-xs sm:text-sm font-medium underline hover:text-red">
            All updates
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ANNOUNCEMENTS.map((ann, idx) => (
            <MotionReveal key={ann.slug} delay={idx * 0.08}>
              <Link
                href={`/announcements/${ann.slug}`}
                className="block group py-2"
              >
                <div className="flex items-center gap-3 font-mono text-xs text-graphite mb-1.5">
                  <span>{ann.date}</span>
                  <span>·</span>
                  <span className="text-red font-semibold">{ann.category}</span>
                </div>
                <h3 className="font-display font-bold text-lg mb-1.5 group-hover:underline">
                  {ann.title}
                </h3>
                <p className="text-xs sm:text-sm text-graphite leading-relaxed">{ann.excerpt}</p>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* 8. Get Involved Split with Calendar SVG Motifs */}
      <section className="border-y-[1.5px] border-ink grid grid-cols-1 md:grid-cols-2">
        <div className="bg-yellow px-5 sm:px-10 lg:px-16 py-12 sm:py-14 flex flex-col justify-between gap-6 border-b-[1.5px] md:border-b-0 md:border-r-[1.5px] border-ink">
          <div className="flex items-start justify-between gap-4">
            <div className="max-w-md">
              <p className="font-mono text-xs font-semibold mb-2">Organizations</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2">
                Partner, host a stall, or support outreach
              </h2>
              <p className="text-sm text-ink/90 leading-relaxed">
                Universities, college clubs, open-source communities, startups, and public
                institutions can collaborate on sessions, stalls, and the RTIH Hackathon.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <img
                src="/calendar/community-hands.png"
                alt="Community raising hands together"
                className="w-28 h-28 object-contain"
              />
              <CalendarAntennaSvg />
            </div>
          </div>
          <Link href="/get-involved/organizations" className="btn-outline self-start">
            For organizations
          </Link>
        </div>

        <div className="bg-paper px-5 sm:px-10 lg:px-16 py-12 sm:py-14 flex flex-col justify-between gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="max-w-md">
              <p className="font-mono text-xs font-semibold text-red mb-2">
                Individuals &amp; volunteers
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2">
                Attend, volunteer, or share your work
              </h2>
              <p className="text-sm text-graphite leading-relaxed">
                Join the Visakhapatnam edition as an attendee, volunteer, speaker, or hackathon
                participant.
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <img
                src="/calendar/youth-forward.png"
                alt="Youth looking forward"
                className="w-28 h-28 object-contain"
              />
              <img
                src="/calendar/maker-bulb.png"
                alt="Be a Maker lightbulb"
                className="w-16 h-16 object-contain"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/get-involved/individuals" className="btn-outline">
              For individuals
            </Link>
            <Link href="/get-involved" className="btn-red">
              Volunteer with us
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Collaborators Strip with Book & Rocket Calendar Motifs */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-ink">
          <div className="flex items-center gap-3">
            <CalendarBookSvg className="w-10 h-8 hidden sm:block" />
            <h2 className="font-display text-2xl font-bold">Ecosystem &amp; Collaborators</h2>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/partners" className="text-xs sm:text-sm font-medium underline hover:text-red">
              Full partner directory
            </Link>
            <img
              src="/calendar/fist-bump.png"
              alt="Solidarity hands"
              className="h-7 w-auto hidden sm:block object-contain drop-shadow-[0_1px_0_#0d0d0d]"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PARTNER_GROUPS.slice(0, 3).map((group, idx) => (
            <MotionReveal key={group.category} delay={idx * 0.08}>
              <h3 className="font-mono text-xs text-graphite mb-3">{group.category}</h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
                {group.items.map((item) => (
                  <li key={item.name} className="editorial-sweep">
                    {item.name}
                  </li>
                ))}
              </ul>
            </MotionReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
