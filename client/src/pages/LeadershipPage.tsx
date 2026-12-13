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
          {PROFILE.fatehRole} at Thapar Institute of Engineering &amp; Technology&apos;s Formula Student Electric program—transitioning 16 combustion seasons (TUFF 01–16) into electric builds (TUFF 17–19), leading 40–50 engineers against an INR 45L budget, contributing STM32/ESP32 DAQ telemetry, FB 2026 Cost Real Case (23.00/25), BPP (ReDrive &amp; Trackverse), initial Custom BMS R&amp;D (halted), and teamfateh.com.
        </p>
      </header>

      <section aria-labelledby="roles-heading" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="pub-card p-5 space-y-3">
          <div className="font-mono-tabular text-xs font-bold text-[#c2410c]">
            PERSONAL LEADERSHIP · JAN 2026 – PRESENT
          </div>
          <h2 id="roles-heading" className="font-display font-bold text-xl text-[#16161a]">
            Team Manager — Team Fateh (40–50 Engineers · ₹45L Budget)
          </h2>
          <p className="text-sm text-[#4a4a52] leading-relaxed">
            <RichText text="Lead 40–50 cross-functional engineers across 6 divisions (`Vehicle Dynamics`, `Aerodynamics`, `Powertrain & Thermal`, `Electronics`, `Data Acquisition`, `Structures`) against an INR 45L annual budget—coordinating design reviews, sponsor engagement, industry relations, procurement, alumni coordination, and Formula Bharat / SUPRA SAE operations." />
          </p>
        </div>

        <div className="pub-card p-5 space-y-3">
          <div className="font-mono-tabular text-xs font-bold text-[#0f766e]">
            PERSONAL TECHNICAL CONTRIBUTION · OCT 2023 – PRESENT
          </div>
          <h2 className="font-display font-bold text-xl text-[#16161a]">
            Electronics &amp; Data Acquisition Engineer
          </h2>
          <p className="text-sm text-[#4a4a52] leading-relaxed">
            <RichText text="Worked on STM32/ESP32 sensor integration, real-time EV telemetry, and cross-subteam debugging through the IC-to-EV shift (`TUFF 16 -> 17 -> 18`). Also led the FB 2026 ISA-95 Cost Real Case (`23.00/25`), contributed to BPP (`ReDrive` & `Trackverse`) and initial Custom BMS R&D (halted prior to fabrication), and built `teamfateh.com` features." />
          </p>
        </div>
      </section>

      <section aria-labelledby="comp-record" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ddd6ca] pb-2.5">
          <h2 id="comp-record" className="font-display text-2xl font-bold text-[#16161a]">
            Team Competition History &amp; IC-to-EV Progression
          </h2>
          <span className="font-mono-tabular text-[11px] uppercase px-2 py-0.5 rounded bg-[#efece4] text-[#4a4a52]">
            Team-Level Achievements
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="pub-card p-4 space-y-1.5 border-l-4 border-l-[#0f766e]">
            <div className="font-mono-tabular text-xs font-bold text-[#0f766e]">SUPRA SAE 2026 (TUFF 18)</div>
            <p className="text-sm font-semibold text-[#16161a]">Overall EV P3 · Cost P1 · EDR P2 · BPP (EV) P2</p>
            <p className="text-xs text-[#4a4a52]">Cleared Accumulator &amp; Mechanical TI; halted at brake test and did not progress to dynamic events.</p>
          </div>
          <div className="pub-card p-4 space-y-1.5 border-l-4 border-l-[#c2410c]">
            <div className="font-mono-tabular text-xs font-bold text-[#c2410c]">Formula Bharat 2026 (E04)</div>
            <p className="text-sm font-semibold text-[#16161a]">Cost 75.30/100 · Real Case 23.00/25</p>
            <p className="text-xs text-[#4a4a52]">Cleared Accumulator TI &amp; Mechanical TI; ISA-95 digital-manufacturing case scenario scored 23.00/25.</p>
          </div>
          <div className="pub-card p-4 space-y-1.5 border-l-4 border-l-[#1d4ed8]">
            <div className="font-mono-tabular text-xs font-bold text-[#1d4ed8]">SUPRA SAE 2025 (TUFF 17)</div>
            <p className="text-sm font-semibold text-[#16161a]">Overall EV P3 · 1st Engineering Design</p>
            <p className="text-xs text-[#4a4a52]">Inaugural electric vehicle (Emrax 228, 285.6V) transitioning from 16 IC seasons (TUFF 01–16).</p>
          </div>
          <div className="pub-card p-4 space-y-1.5 border-l-4 border-l-[#92400e]">
            <div className="font-mono-tabular text-xs font-bold text-[#92400e]">FB &apos;25 &amp; Pi-EV &apos;24</div>
            <p className="text-sm font-semibold text-[#16161a]">FB &apos;25 Top 10 &amp; Design Finalist · Pi-EV Procurement Winner</p>
            <p className="text-xs text-[#4a4a52]">First electric-season procurement &amp; static design milestones under TUFF 17 transition.</p>
          </div>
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
