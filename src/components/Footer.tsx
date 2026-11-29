import { profile } from "@/content/profile";
import type { NavItem } from "./Nav";

/** Year is computed once per build/deploy and cached. */
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer({ items }: { items: NavItem[] }) {
  const year = await getYear();
  return (
    <footer className="border-t border-ink">
      <div className="shell pt-20 pb-24 md:pt-28 md:pb-28">
        <p className="t-label text-muted">Thanks for reading this far.</p>
        <p className="mt-6 font-serif text-[clamp(3rem,12vw,9rem)] leading-[0.9] tracking-[-0.03em]">
          {profile.firstName}
          <em className="text-accent">.</em>
        </p>

        <div className="mt-16 grid gap-10 border-t border-rule pt-10 sm:grid-cols-3">
          <nav aria-label="Footer">
            <p className="t-label mb-4 text-muted">Index</p>
            <ul className="space-y-2">
              {items.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`} className="link-draw">
                    {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="t-label mb-4 text-muted">Contact</p>
            <ul className="space-y-2">
              <li>
                <a href={`mailto:${profile.email}`} className="link-draw break-all">
                  {profile.email}
                </a>
              </li>
              {profile.socials.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-draw">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-label mb-4 text-muted">Colophon</p>
            <p className="text-muted">
              Set in Instrument Serif, Inter &amp; JetBrains Mono. Designed and built with Next.js.
            </p>
          </div>
        </div>

        <div className="t-label mt-16 flex flex-wrap justify-between gap-4 text-muted">
          <span>
            © {year} {profile.name}
          </span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
