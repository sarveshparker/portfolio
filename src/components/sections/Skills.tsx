import { profile } from "@/content/profile";
import Reveal from "../Reveal";
import SectionShell from "../SectionShell";

/** Groups skills by category, rendered as an editorial index — no fake percentage bars. */
export default function Skills({ index }: { index: number }) {
  const groups = profile.skills.reduce<Record<string, typeof profile.skills>>((acc, s) => {
    (acc[s.category] ??= []).push(s);
    return acc;
  }, {});

  return (
    <SectionShell
      id="skills"
      index={index}
      label="Toolkit"
      title={
        <>
          The languages I <em>think</em> in.
        </>
      }
    >
      <div className="space-y-16">
        {Object.entries(groups).map(([category, skills]) => (
          <div key={category}>
            <Reveal>
              <h3 className="t-label flex justify-between border-b border-ink pb-3">
                <span>{category}s</span>
                <span className="text-muted">{String(skills.length).padStart(2, "0")}</span>
              </h3>
            </Reveal>
            <ul>
              {skills.map((skill, i) => (
                <Reveal as="li" key={skill.name} delay={0.07 * i}>
                  <div className="group relative grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b border-rule py-6 md:grid-cols-[5rem_1fr_auto] md:py-8">
                    <span className="t-label text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-serif text-[clamp(2.5rem,7vw,5rem)] leading-none tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:translate-x-2 motion-reduce:transform-none">
                      {skill.name}
                    </span>
                    <span className="t-label flex items-center gap-2 text-muted">
                      <span
                        aria-hidden
                        className={`size-1.5 rounded-full ${skill.level === "Comfortable" ? "bg-accent" : "border border-muted"}`}
                      />
                      {skill.level}
                    </span>
                    <span
                      aria-hidden
                      className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-x-100"
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
