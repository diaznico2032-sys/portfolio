"use client";

import { Block, CaseBody, CaseHeader, Chips, Section, Steps } from "./parts";
import { approach, experience, footer, lookingFor, sideBuilds, toolkit } from "@/lib/content";

// Source: the November 2026 resume. Everything the v1 site carried: roles, approach, toolkit, side builds, availability.

export default function BackgroundCase() {
  return (
    <CaseBody>
      <CaseHeader
        eyebrow="Background"
        title="Experience, toolkit and availability"
        intro={footer.education}
      />

      <Section title="Experience">
        <ol className="space-y-3">
          {experience.map((r) => (
            <li key={r.id} className="rounded-2xl border border-hairline bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-[16px] font-medium text-ink">{r.role}</p>
                <p className="text-[12px] text-mute">{r.period}</p>
              </div>
              <p className="text-[13.5px] text-slate">{r.org}</p>
              <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-slate">
                {r.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-black/30" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="How I work">
        <Steps steps={approach.map((a) => ({ label: a.label.toUpperCase(), title: a.title, body: a.body }))} />
      </Section>

      <Section title="Toolkit">
        <div className="space-y-4">
          {toolkit.map((g) => (
            <div key={g.name}>
              <p className="mb-2 text-[13px] font-medium text-ink">{g.name}</p>
              <Chips items={g.items} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Side builds">
        <div className="grid gap-3 sm:grid-cols-2">
          {sideBuilds.map((b) => (
            <div key={b.name} className="rounded-2xl border border-hairline bg-white p-4">
              <p className="text-[15px] font-medium text-ink">{b.name}</p>
              <p className="mt-1 text-[14px]">{b.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="What I'm looking for">
        <div className="grid gap-3 sm:grid-cols-3">
          {lookingFor.roles.map((r) => (
            <div key={r.title} className="rounded-2xl border border-hairline bg-white p-4">
              <p className="text-[15px] font-medium text-ink">{r.title}</p>
              <p className="mt-1 text-[13.5px] leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
        <Block>
          <Chips items={lookingFor.details} />
        </Block>
      </Section>
    </CaseBody>
  );
}
