import React from "react";
import { Link } from "wouter";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PROFILE, VEHICLES } from "@/data/portfolioData";
import { AttributionBadge, EvidenceStatusBadge } from "@/components/AttributionBadge";
import { RichText } from "@/components/RichText";

export function LeadershipPage() {
  return (
    <div className="site-container py-8 sm:py-12 space-y-10">
      <header className="space-y-3 border-b border-[#ddd6ca] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <AttributionBadge type="personally-contributed" />
          <AttributionBadge type="team-achievement" />
          <EvidenceStatusBadge status="verified" />
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#16161a]">
          Team Fateh — Engineering &amp; Team Leadership
        </h1>
        <p className="text-sm sm:text-base text-[#4a4a52] max-w-3xl">
          {PROFILE.fatehRole} at Thapar Institute of Engineering &amp; Technology&apos;s Formula Student Electric team — overseeing a 40–50 member cross-functional team against an INR 45L budget, along with the FB 2026 Cost Real Case (23.00/25 score), BPP (ReDrive &amp; Trackverse), and initial Custom BMS R&amp;D (halted right now).
        </p>
      </header>

      <section aria-labelledby="roles-heading" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="pub-card p-5 space-y-2">
          <div className="font-mono-tabular text-xs font-bold text-[#c2410c]">
            SEASON 2026–27 · JAN 2026 – PRESENT
          </div>
          <h2 id="roles-heading" className="font-display font-bold text-xl text-[#16161a]">
            Team Manager — Team Fateh
          </h2>
          <p className="text-sm text-[#4a4a52] leading-relaxed">
            <RichText text="Listed on the Season 2026–27 Team Leaders roster (`team_current.json`) alongside Team Captain, Vice Captain, Technical Directors, and Subsystem Leads across Vehicle Dynamics, Aerodynamics, Powertrain & Thermal, Electronics, Data Acquisition, and Structures." />
          </p>
        </div>

        <div className="pub-card p-5 space-y-2">
          <div className="font-mono-tabular text-xs font-bold text-[#0f766e]">
            SEASON 2025–26 · OCT 2023 – PRESENT
          </div>
          <h2 className="font-display font-bold text-xl text-[#16161a]">
            Electronics &amp; Data Acquisition Engineer
          </h2>
          <p className="text-sm text-[#4a4a52] leading-relaxed">
            <RichText text="Served on the Electronics & DAQ roster (`team_current.json`) and engineered Team Fateh's Next.js digital platform (`teamfateh.com`), documenting 16 historical racecars and team testing culture." />
          </p>
        </div>
      </section>

      <section aria-labelledby="fleet-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ddd6ca] pb-2.5">
          <h2 id="fleet-heading" className="font-display text-2xl font-bold text-[#16161a]">
            Electric Vehicle Progression (TUFF 17–19)
          </h2>
          <a
            href={PROFILE.teamFatehSite}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tabular text-xs font-semibold text-[#c2410c] hover:underline inline-flex items-center gap-1"
          >
            <span>teamfateh.com</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {VEHICLES.map((v) => (
            <article key={v.id} className="pub-card overflow-hidden flex flex-col justify-between">
              {v.image && (
                <img
                  src={`${(import.meta.env.BASE_URL || "/").replace(/\/$/, "")}/${v.image.replace(/^\.\//, "").replace(/^\//, "")}`}
                  alt={`${v.id} Team Fateh Formula Student electric vehicle`}
                  className="w-full h-44 object-cover bg-[#f7f4ee] border-b border-[#ddd6ca]"
                  decoding="async"
                />
              )}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-lg text-[#16161a]">{v.id}</h3>
                    <span className="font-mono-tabular text-xs px-2 py-0.5 rounded bg-[#efece4] text-[#4a4a52]">
                      {v.season}
                    </span>
                  </div>
                  <p className="text-xs text-[#4a4a52] leading-relaxed">{v.summary}</p>
                </div>
                <div className="space-y-2 pt-3 border-t border-[#ddd6ca]">
                  <dl className="space-y-1 text-xs font-mono-tabular">
                    {v.specs.map((s) => (
                      <div key={s.label} className="flex justify-between">
                        <dt className="text-[#5c5c66]">{s.label}</dt>
                        <dd className="font-semibold text-[#16161a]">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="pt-2 border-t border-[#ddd6ca] space-y-1">
                    {v.teamAchievements.map((a) => (
                      <p key={a} className="text-[11px] font-mono-tabular text-[#065f46]">
                        · {a}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Related Formula Student case studies" className="flex flex-wrap gap-3">
        <Link href="/work/formula-student-ev" className="pub-btn text-xs">
          <span>Full Team Fateh Case Study</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
        <Link href="/work/team-fateh-portal" className="pub-btn text-xs">
          <span>teamfateh.com Web Platform</span>
        </Link>
      </section>
    </div>
  );
}
