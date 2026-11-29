import { profile } from "@/content/profile";
import Reveal from "../Reveal";
import SectionShell from "../SectionShell";

export default function About({ index }: { index: number }) {
  const { about, interests } = profile;
  return (
    <SectionShell
      id="about"
      index={index}
      label="About"
      title={
        <>
          Curious by nature, <em>engineer</em> in training.
        </>
      }
    >
      <div className="grid gap-16 lg:grid-cols-9 lg:gap-6">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="t-lead max-w-[30ch]">{about.lead}</p>
          </Reveal>
          <div className="mt-10 max-w-[60ch] space-y-6 text-muted">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-3 lg:col-start-7" aria-labelledby="interests-title">
          <Reveal>
            <h3 id="interests-title" className="t-label border-b border-ink pb-3">
              Outside the code
            </h3>
          </Reveal>
          <ul>
            {interests.map((item, i) => (
              <Reveal as="li" key={item.name} delay={0.06 * i}>
                <div className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
                  <span className="font-serif text-2xl leading-tight">{item.name}</span>
                  <span className="t-label text-muted">{item.kind}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </aside>
      </div>
    </SectionShell>
  );
}
