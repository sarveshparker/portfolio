import { profile } from "@/content/profile";
import Reveal from "../Reveal";
import SectionShell from "../SectionShell";

/** Only rendered when profile.experience has entries (see page.tsx). */
export default function Experience({ index }: { index: number }) {
  return (
    <SectionShell
      id="experience"
      index={index}
      label="Experience"
      title={
        <>
          Experience &amp; <em>activities.</em>
        </>
      }
    >
      <ol className="border-t border-ink">
        {profile.experience.map((item, i) => (
          <li key={item.role + item.organisation} className="border-b border-rule">
            <Reveal delay={0.05 * i}>
              <div className="grid gap-4 py-8 md:grid-cols-[11rem_1fr_auto] md:gap-10">
                <p className="t-label text-muted">{item.period}</p>
                <div>
                  <h3 className="font-serif text-2xl leading-tight md:text-3xl">{item.role}</h3>
                  <p className="mt-1 text-muted">{item.organisation}</p>
                  <p className="mt-4 max-w-[60ch] text-muted">{item.description}</p>
                </div>
                <p className="t-label text-accent">{item.type}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
