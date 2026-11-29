---
name: portfolio-design
description: Design system for Sarvesh R.S's portfolio ("The Notebook" — light editorial). Use whenever adding or changing any UI, section, component, colour, font size, spacing or animation in this project.
---

# The Notebook — design system

The site reads like a well-made engineering journal: warm paper, ink, numbered chapters,
hairline rules, generous whitespace. Calm, confident, honest. Never "AI template".

## Truthfulness rule (most important)
All personal content lives in `src/content/profile.ts`. Never invent skills, projects,
experience, certifications, dates, numbers or testimonials. Empty lists hide their section.

## Colour tokens (defined in `src/app/globals.css`, never hard-code hex in components)
| Token | Light | Dark ("night paper") | Use |
|---|---|---|---|
| `paper` | #F6F3EE | #121110 | page background |
| `paper-2` | #EDE8E0 | #1B1A18 | quiet surfaces, image frames |
| `ink` | #1A1A1A | #ECE7DF | primary text, primary button |
| `muted` | #5F5A54 | #9E978D | secondary text, captions |
| `rule` | #D9D2C6 | #2C2A27 | hairlines, borders |
| `accent` | #1F3BD1 | #9AABFF | links, focus, one highlight per view |

Accent is rare: at most one accent element per screen-height. No gradients. No shadows
beyond a hairline. Body text must keep ≥ 4.5:1 contrast.

## Typography
- `font-serif` — Instrument Serif (display, h1/h2, lead paragraphs; italics for emphasis).
- `font-sans` — Inter (body, UI).
- `font-mono` — JetBrains Mono (labels, indices, metadata). Always uppercase, `tracking-label`.

Scale (utility classes in globals.css):
- `.t-display` clamp(3.75rem → 10rem), leading 0.9, tracking -0.03em
- `.t-h2` clamp(2.5rem → 4.75rem), leading 1
- `.t-h3` clamp(1.75rem → 2.5rem), leading 1.1
- `.t-lead` clamp(1.375rem → 1.875rem) serif, leading 1.3
- body 1.0625rem / 1.7; `.t-label` 0.72rem mono uppercase 0.14em

One h1 (the name). Each section has one h2. Never skip levels.

## Spacing & layout
- 8px base grid (Tailwind's 4px steps, use even steps: 2, 4, 6, 8, 12, 16, 24, 32).
- Container: `.shell` = max-w 1280px, 20px gutter on mobile, 40px on desktop.
- Sections: `py-24 md:py-36`, separated by a full-width hairline `border-t border-rule`.
- Section layout: 12-col grid; left 3 cols hold the chapter label (`01 — About`), right 9 cols hold content. Stacks on mobile.

## Components
- **Buttons**: rectangular, radius 2px, 48px tall, mono-free Inter 15px medium.
  Primary = ink background / paper text. Secondary = hairline border. Hover: arrow nudges, background shifts to accent (primary) or border to ink (secondary).
- **Links**: ink text with an accent underline that draws in from the left on hover (`.link-draw`).
- **Cards**: there are no boxed cards. Use rows separated by hairlines (index · title · meta). Radius 0–2px only.
- **Images**: framed on `paper-2`, fixed aspect ratios (portrait 4:5, project 16:10), caption below in `.t-label`.
- **Forms**: underline-only inputs, label above in `.t-label`, error text in accent-free red token `--danger`.

## Motion (Framer Motion via `motion/react`)
- `Reveal` component: fade + 24px rise, 0.7s, ease [0.22, 1, 0.36, 1], once, staggered 0.08s.
- Hover transitions 200–300ms. Never bounce, spin, parallax-jack, or animate colour of large areas.
- `MotionConfig reducedMotion="user"` wraps the app; CSS also disables smooth scroll and transitions under `prefers-reduced-motion`.

## Avoid
Generic hero with gradient blob, skill percentage bars, emoji icons, glassmorphism,
oversized rounded cards, more than one accent colour, stock photos, fake testimonials.
