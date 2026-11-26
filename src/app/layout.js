import './globals.css';
import { site } from '@/config/site';
import { Providers } from '@/components/motion/Providers';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

// Fonts are self-hosted in /public/fonts and declared in globals.css.
// next/font/google was removed: Turbopack intermittently failed to resolve some
// Google Fonts URLs ("Can't resolve '@vercel/turbopack-next/internal/font/google/font'").
const preloadFonts = ['/fonts/inter-latin-wght-normal.woff2', '/fonts/sora-latin-wght-normal.woff2'];

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'CRM for education',
    'admissions CRM',
    'lead management',
    'WhatsApp automation',
    'cohort management',
    'payment links and EMI',
    'counsellor CRM',
    'learner onboarding',
  ],
  icons: { icon: '/favicon.ico' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: { card: 'summary_large_image', title: site.name, description: site.description },
};

export const viewport = {
  themeColor: '#194cff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {preloadFonts.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Providers>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
