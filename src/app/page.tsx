import { profile } from "@/content/profile";
import Nav, { type NavItem } from "@/components/Nav";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";

type SectionDef = NavItem & { show: boolean; Component: React.ComponentType<{ index: number }> };

/** Section order. Sections with no content are hidden automatically and numbering adjusts. */
const sectionDefs: SectionDef[] = [
  { id: "about", label: "About", show: true, Component: About },
  { id: "skills", label: "Toolkit", show: profile.skills.length > 0, Component: Skills },
  { id: "education", label: "Education", show: profile.education.length > 0, Component: Education },
  { id: "work", label: "Work", show: true, Component: Projects },
  { id: "experience", label: "Experience", show: profile.experience.length > 0, Component: Experience },
  { id: "certifications", label: "Certifications", show: profile.certifications.length > 0, Component: Certifications },
  { id: "contact", label: "Contact", show: true, Component: Contact },
];

export default function Home() {
  const sections = sectionDefs.filter((s) => s.show);
  const navItems = sections.map(({ id, label }) => ({ id, label }));

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    alumniOf: profile.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution })),
    knowsAbout: profile.skills.map((s) => s.name),
    address: { "@type": "PostalAddress", addressLocality: "Dindigul", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    sameAs: profile.socials.map((s) => s.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav items={navItems} name={profile.name} initials={profile.initials} />
      <main id="main">
        <Hero />
        {sections.map(({ id, Component }, i) => (
          <Component key={id} index={i + 1} />
        ))}
      </main>
      <Footer items={navItems} />
      <BackToTop />
    </>
  );
}
