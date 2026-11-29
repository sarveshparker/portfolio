import { profile } from "@/content/profile";
import ContactForm from "../ContactForm";
import CopyEmail from "../CopyEmail";
import Reveal from "../Reveal";
import SectionShell from "../SectionShell";

export default function Contact({ index }: { index: number }) {
  return (
    <SectionShell
      id="contact"
      index={index}
      label="Contact"
      title={
        <>
          Looking for an intern? <em>Say hello.</em>
        </>
      }
    >
      <div className="grid gap-16 lg:grid-cols-9 lg:gap-6">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="max-w-[40ch] text-muted">
              I&rsquo;m {profile.availability.toLowerCase()}. The fastest way to reach me is email &mdash; or
              use the form and it&rsquo;ll land in the same inbox.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <dl className="mt-12 space-y-8">
              <div>
                <dt className="t-label flex items-center justify-between text-muted">
                  <span>Email</span>
                  <CopyEmail email={profile.email} />
                </dt>
                <dd className="mt-2 border-b border-rule pb-4">
                  <a href={`mailto:${profile.email}`} className="link-draw font-serif text-[clamp(1.25rem,2.4vw,1.75rem)] break-all">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="t-label text-muted">Based in</dt>
                <dd className="mt-2 border-b border-rule pb-4 font-serif text-[1.5rem]">{profile.location}</dd>
              </div>
              {profile.socials.length > 0 && (
                <div>
                  <dt className="t-label text-muted">Elsewhere</dt>
                  <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                    {profile.socials.map((s) => (
                      <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="link-draw font-serif text-[1.5rem]">
                        {s.label}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-5">
          <ContactForm to={profile.email} />
        </Reveal>
      </div>
    </SectionShell>
  );
}
