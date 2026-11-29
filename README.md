# Sarvesh R.S — Portfolio

A personal portfolio in a light-editorial "notebook" style, built with **Next.js 16**, **TypeScript**,
**Tailwind CSS 4**, **Motion** (Framer Motion) and **Lucide** icons.

---

## Run it locally

Node.js 22 is installed at `~/.local/node`. If `npm` isn't found in a new terminal, run this first
(or add it to `~/.zshrc` to make it permanent):

```bash
export PATH="$HOME/.local/node/bin:$PATH"
```

```bash
cd ~/Desktop/portfolio
npm install        # first time only
npm run dev        # open http://localhost:3000
```

Production check: `npm run build && npm start`.

---

## Project structure

```
src/
├── content/profile.ts        ← ALL your personal content (edit this)
├── app/
│   ├── layout.tsx            fonts, SEO metadata, theme setup
│   ├── page.tsx              section order + auto-hiding of empty sections
│   ├── globals.css           colour tokens, type scale, buttons
│   ├── opengraph-image.tsx   social share image (auto-generated)
│   ├── icon.svg / apple-icon favicon
│   └── sitemap.ts, robots.ts
├── components/
│   ├── sections/             Hero, About, Skills, Education, Projects,
│   │                         Experience, Certifications, Contact
│   ├── Nav, Footer, BackToTop, ThemeToggle, ContactForm, Reveal …
public/images/                photos and project screenshots
.claude/skills/portfolio-design/SKILL.md   the design system rules
```

---

## Updating your information

Everything lives in **`src/content/profile.ts`**. Save the file and the site updates.

- **Intro / About**: edit `intro` and `about`. The About text is a draft written from your
  answers, so please rewrite it in your own voice.
- **Skills**: add `{ name: "Java", category: "Language", level: "Learning" }`. New categories
  (e.g. `"Tool"`) create their own group automatically.
- **Education details**: add verified items to `details`, e.g. `"CGPA 8.7 (Semester 1)"`, and bump
  `currentYear` each year.
- **GitHub / LinkedIn**: add to `socials`:
  `{ label: "GitHub", url: "https://github.com/yourname" }`. They appear in hero, contact and footer.
- **Experience & certifications**: add entries to `experience` / `certifications`. Those sections
  (and their nav links) appear automatically when the list is no longer empty.

## Adding a project

1. Save a screenshot (16:10, e.g. 1600×1000) to `public/images/projects/my-project.png`.
2. Add to `projects` in `profile.ts`:

```ts
{
  title: "Student Grade Calculator",
  description: "A command-line tool that …",
  image: "/images/projects/my-project.png",
  imageAlt: "Terminal showing the grade report",
  tech: ["Python"],
  contribution: "Designed and built it solo.",
  year: "2026",
  githubUrl: "https://github.com/yourname/grade-calculator",
  liveUrl: undefined,
},
```

The "blank notebook" placeholder is replaced by your projects automatically.

## Replacing your photo

Overwrite `public/images/sarvesh-portrait.jpg` (portrait, 4:5 ratio, ≥ 1000 px wide), or put a new file
in `public/images/` and update `portrait.src` / `portrait.alt` in `profile.ts`.

---

## Contact form

The form works in two modes:

- **Without a key (now):** "Write email" opens the visitor's email app with the message pre-filled.
  The page clearly says so and never shows a fake "sent" message.
- **With Web3Forms (recommended):** messages go straight to your inbox.
  1. Go to https://web3forms.com, enter your email, and copy the free access key they send you.
  2. Create `.env.local` (copy `.env.example`) and set `NEXT_PUBLIC_WEB3FORMS_KEY=your-key`.
  3. On Vercel, add the same variable under *Project → Settings → Environment Variables*, then redeploy.

---

## Deploying (Vercel, free)

1. Create a GitHub account and a new repository; push this folder to it
   (`git init && git add . && git commit -m "Portfolio" && git remote add origin … && git push -u origin main`).
2. Sign in at https://vercel.com with GitHub → **Add New Project** → import the repo → **Deploy**.
3. Add environment variables: `NEXT_PUBLIC_SITE_URL` (your final URL, e.g. `https://sarvesh-rs.vercel.app`)
   and `NEXT_PUBLIC_WEB3FORMS_KEY`. Redeploy.
4. Optional: add a custom domain under *Settings → Domains*.

### Deployment checklist

- [ ] Rewrite the About draft in your own words
- [ ] Create GitHub + LinkedIn and add them to `socials`
- [ ] Get a Web3Forms key and set `NEXT_PUBLIC_WEB3FORMS_KEY`
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the live URL
- [ ] `npm run build` passes locally
- [ ] Send yourself a test message through the live form
- [ ] Paste the live URL into LinkedIn's Post Inspector to check the share preview
- [ ] Run Lighthouse in Chrome DevTools on the live site
