import Reveal from "./Reveal";

type Props = {
  id: string;
  index: number;
  label: string;
  title: React.ReactNode;
  children: React.ReactNode;
};

/** Standard chapter layout: numbered label on the left, content on the right. */
export default function SectionShell({ id, index, label, title, children }: Props) {
  const num = String(index).padStart(2, "0");
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule">
      <div className="shell grid grid-cols-12 gap-x-6 gap-y-10 py-24 md:py-36">
        <div className="col-span-12 md:col-span-3">
          <p className="t-label text-muted md:sticky md:top-28">
            <span className="text-accent">{num}</span> — {label}
          </p>
        </div>
        <div className="col-span-12 md:col-span-9">
          <Reveal>
            <h2 id={`${id}-title`} className="t-h2 max-w-[18ch]">
              {title}
            </h2>
          </Reveal>
          <div className="mt-14 md:mt-20">{children}</div>
        </div>
      </div>
    </section>
  );
}
