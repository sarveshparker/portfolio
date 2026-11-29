/**
 * The public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL when you deploy
 * (e.g. https://sarvesh.vercel.app) so SEO tags, sitemap and share images use it.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
