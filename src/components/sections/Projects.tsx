import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { profile, type Project } from "@/content/profile";
import Reveal from "../Reveal";
import SectionShell from "../SectionShell";

function ProjectEntry({ project, i }: { project: Project; i: number }) {
  const primaryUrl = project.liveUrl ?? project.githubUrl;
  const flip = i % 2 === 1;
  return (
    <article className="group grid items-start gap-8 border-b border-rule py-12 md:grid-cols-12 md:gap-6 md:py-16">
      <Reveal className={`md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : ""}`}>
        <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt ?? `Screenshot of ${project.title}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03] motion-reduce:transform-none"
            />
          ) : (
            <div className="grid size-full place-items-center">
              <span className="font-serif text-6xl italic text-muted">{project.title.charAt(0)}</span>
            </div>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.1} className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
        <p className="t-label flex justify-between text-muted">
          <span>Entry {String(i + 1).padStart(3, "0")}</span>
          <span>{project.year}</span>
        </p>
        <h3 className="t-h3 mt-4">
          {primaryUrl ? (
            <a href={primaryUrl} target="_blank" rel="noopener noreferrer" className="link-draw">
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-4 text-muted">{project.description}</p>

        <dl className="mt-6 space-y-4 text-[0.9375rem]">
          <div>
            <dt className="t-label text-muted">My role</dt>
            <dd className="mt-1">{project.contribution}</dd>
          </div>
          <div>
            <dt className="t-label text-muted">Built with</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="border border-rule px-2 py-1 font-mono text-xs">
                  {t}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Live project <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Source code <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}

function EmptyNotebook() {
  return (
    <Reveal>
      <div className="relative border border-rule bg-paper-2/60">
        <div className="t-label flex items-center justify-between border-b border-rule px-6 py-4 text-muted md:px-10">
          <span>Entry 001</span>
          <span>Status — Blank page</span>
        </div>
        <div className="notebook-lines relative px-6 pt-[calc(2.25rem+0.5rem)] pb-14 md:px-10 md:pl-24">
          <span aria-hidden className="absolute inset-y-0 left-16 hidden w-px bg-accent/40 md:block" />
          <p className="t-h3 leading-[2.25rem] md:text-[2.25rem]">
            The first project <em>goes here.</em>
          </p>
          <p className="mt-[2.25rem] max-w-[52ch] leading-[2.25rem] text-muted">
            I&rsquo;m early in my degree, so this page is still blank &mdash; on purpose. Every project I
            build with Python, C and C++ will be documented here, starting with entry 001.
          </p>
          <p className="mt-[2.25rem] leading-[2.25rem]">
            <a href="#contact" className="link-draw inline-flex items-center gap-2">
              Have a problem I could help build a solution for? Let&rsquo;s talk
              <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
            </a>
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects({ index }: { index: number }) {
  const { projects } = profile;
  return (
    <SectionShell
      id="work"
      index={index}
      label="Work"
      title={
        projects.length ? (
          <>
            Selected <em>work.</em>
          </>
        ) : (
          <>
            A notebook, <em>just opened.</em>
          </>
        )
      }
    >
      {projects.length ? (
        <div className="border-t border-ink">
          {projects.map((p, i) => (
            <ProjectEntry key={p.title} project={p} i={i} />
          ))}
        </div>
      ) : (
        <EmptyNotebook />
      )}
    </SectionShell>
  );
}
