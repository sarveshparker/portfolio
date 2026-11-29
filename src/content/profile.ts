/**
 * ─────────────────────────────────────────────────────────────
 *  ALL PERSONAL CONTENT LIVES HERE.
 *  Edit this file to update the website — no other file needed.
 *  Empty lists ( [] ) automatically hide their section.
 * ─────────────────────────────────────────────────────────────
 */

export type Skill = {
  name: string;
  category: string; // e.g. "Language", "Tool", "Framework"
  level: "Comfortable" | "Learning";
};

export type Project = {
  title: string;
  description: string;
  /** Put the image in /public/images/projects/ and reference it as "/images/projects/name.png". 16:10 looks best. */
  image?: string;
  imageAlt?: string;
  tech: string[];
  contribution: string; // what YOU did
  year: string;
  liveUrl?: string;
  githubUrl?: string;
};

export type Experience = {
  role: string;
  organisation: string;
  period: string; // e.g. "Jan 2027 — Mar 2027"
  type: "Internship" | "Volunteering" | "Club" | "Event" | "Award" | "Other";
  description: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  url?: string; // link to the credential
};

export type SocialLink = { label: string; url: string };

export const profile = {
  name: "Sarvesh R.S",
  firstName: "Sarvesh",
  initials: "SRS",
  title: "Computer Science & Engineering Student",
  location: "Dindigul, Tamil Nadu, India",
  availability: "Open to internship opportunities",
  email: "sarvesh.r.s26cs@psnacet.edu.in",

  /** Hero introduction — keep it to 1–2 sentences. */
  intro:
    "I'm a first-year B.E. Computer Science student at PSNA College of Engineering and Technology. I write programs in Python, C and C++, and I'm looking for an internship where I can learn by building real software.",

  portrait: {
    src: "/images/sarvesh-portrait.jpg",
    alt: "Portrait of Sarvesh R.S in a navy blazer and white shirt, wearing glasses",
  },

  /** About section. DRAFT copy written from your answers — please edit it into your own voice. */
  about: {
    lead:
      "I'm at the very start of my engineering journey — and that's exactly why I want to build as much as I can, as early as I can.",
    paragraphs: [
      "I'm studying Computer Science and Engineering at PSNA College of Engineering and Technology, where I'm working through programming fundamentals alongside the rest of my first-year coursework. Python, C and C++ are the languages I'm most comfortable with so far.",
      "My goal right now is simple: find an internship where I can work on real problems, learn from experienced engineers, and turn classroom knowledge into software people actually use.",
      "Outside of code, I'm curious about how things work and how they came to be — which is why you'll find me behind a camera, reading about world history, or getting lost in chemistry.",
    ],
  },

  interests: [
    { name: "Photography", kind: "Hobby" },
    { name: "World history", kind: "Interest" },
    { name: "Chemistry", kind: "Interest" },
    { name: "Anime", kind: "Interest" },
  ],

  skills: [
    { name: "Python", category: "Language", level: "Comfortable" },
    { name: "C", category: "Language", level: "Comfortable" },
    { name: "C++", category: "Language", level: "Comfortable" },
  ] satisfies Skill[],

  education: [
    {
      institution: "PSNA College of Engineering and Technology",
      place: "Dindigul, Tamil Nadu",
      degree: "B.E. Computer Science and Engineering",
      start: "2026",
      end: "2030",
      status: "In progress — Year 1",
      /** Used for the small progress indicator (year X of Y). */
      currentYear: 1,
      totalYears: 4,
      details: [] as string[], // e.g. "CGPA 8.9 (Sem 1)" — add only what's verified
    },
  ],

  projects: [] as Project[],

  experience: [] as Experience[],

  certifications: [] as Certification[],

  /** Add GitHub / LinkedIn here when you create them, e.g. { label: "GitHub", url: "https://github.com/yourname" } */
  socials: [] as SocialLink[],
};

export type Profile = typeof profile;
