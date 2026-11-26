// ---------- Brand ----------
// Change the brand name here (or set BRAND_NAME in .env / Vercel) and it updates
// everywhere: logo text, header, footer, page titles, SEO, social card and all copy.
// The product name is derived as `${BRAND_NAME} CRM` (see src/config/site.js).
const BRAND_NAME = process.env.BRAND_NAME || 'WsCube Tech';

// Domain used for the contact email and the company website link.
// Set SITE_DOMAIN in .env / Vercel once the final domain is decided.
const SITE_DOMAIN = process.env.SITE_DOMAIN || 'wscubetech.com';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets a verification build run beside a live `next dev` without sharing .next
  distDir: process.env.NEXT_DIST_DIR || '.next',
  poweredByHeader: false,
  // Inlined at build time, so they are available in both server and client components.
  env: {
    BRAND_NAME,
    SITE_DOMAIN,
    APP_NAME: `${BRAND_NAME} CRM`,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'motion'],
  },
};

export default nextConfig;
