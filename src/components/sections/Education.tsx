import { profile } from "@/content/profile";
import Reveal from "../Reveal";
import SectionShell from "../SectionShell";

export default function Education({ index }: { index: number }) {
  return (
    <SectionShell
      id="education"
      index={index}
      label="Education"
      title={
        <>
          Where I&rsquo;m <em>learning</em> the craft.
        </>
      }
    >
      <ol className="border-t border-ink">
        {profile.education.map((ed) => (
          <li key={ed.institution + ed.start} className="border-b border-rule">
            <Reveal>
              <div className="grid gap-6 py-10 md:grid-cols-[11rem_1fr] md:gap-10 md:py-12">
                <p className="t-label text-muted">
                  {ed.start} — {ed.end}
                  <span className="mt-1 block normal-case tracking-normal">(expected)</span>
                </p>
                <div>
                  <h3 className="t-h3">{ed.degree}</h3>
                  <p className="mt-3 text-muted">
                    {ed.institution} · {ed.place}
                  </p>

                  <div className="mt-8 max-w-md">
                    <div className="t-label mb-3 flex justify-between text-muted">
                      <span>{ed.status}</span>
                      <span>
                        {ed.currentYear} / {ed.totalYears}
                      </span>
                    </div>
                    <div
                      className="grid gap-1.5"
                      style={{ gridTemplateColumns: `repeat(${ed.totalYears}, 1fr)` }}
                      role="img"
                      aria-label={`Year ${ed.currentYear} of ${ed.totalYears}`}
                    >
                      {Array.from({ length: ed.totalYears }, (_, i) => (
                        <span
                          key={i}
                          className={`h-1 ${i < ed.currentYear ? "bg-accent" : "bg-rule"}`}
                        />
                      ))}
                    </div>
                  </div>

                  {ed.details.length > 0 && (
                    <ul className="mt-8 space-y-2 text-muted">
                      {ed.details.map((d) => (
                        <li key={d}>— {d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
