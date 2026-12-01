import { about, experience } from "@/lib/about";

/** The experience and personal sections inside the About drawer. */
export default function AboutDetails() {
  return (
    <div className="space-y-12">
      <section aria-label="Experience">
        <h3 className="font-display text-2xl font-black tracking-tight">Experience</h3>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {experience.map((role) => (
            <li key={role.id} className="grid gap-2 py-6 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-5">
              <p className="pt-1 font-mono text-[11px] leading-relaxed text-fg-2">{role.period}</p>
              <div>
                <h4 className="text-lg font-semibold tracking-tight">{role.org}</h4>
                <p className="mt-1 text-sm font-medium">{role.role}</p>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-fg-2">{role.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section aria-label="Outside of work and class">
        <h3 className="font-display text-2xl font-black tracking-tight">Away from the desk</h3>
        <div className="mt-5 space-y-4 border-l-2 border-accent/30 pl-5">
          {about.personal.map((paragraph) => (
            <p key={paragraph} className="text-[16px] leading-relaxed text-fg-2">{paragraph}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
