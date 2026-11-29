import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import Reveal from "../Reveal";
import SectionShell from "../SectionShell";

/** Only rendered when profile.certifications has entries (see page.tsx). */
export default function Certifications({ index }: { index: number }) {
  return (
    <SectionShell
      id="certifications"
      index={index}
      label="Certifications"
      title={
        <>
          Always <em>learning.</em>
        </>
      }
    >
      <ul className="border-t border-ink">
        {profile.certifications.map((c, i) => (
          <li key={c.title} className="border-b border-rule">
            <Reveal delay={0.05 * i}>
              <div className="grid gap-2 py-6 md:grid-cols-[1fr_14rem_8rem] md:items-baseline md:gap-8">
                <h3 className="font-serif text-2xl leading-tight">
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-2">
                      {c.title} <ArrowUpRight className="size-4" strokeWidth={1.5} aria-label="(opens credential)" />
                    </a>
                  ) : (
                    c.title
                  )}
                </h3>
                <p className="text-muted">{c.issuer}</p>
                <p className="t-label text-muted md:text-right">{c.date}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
