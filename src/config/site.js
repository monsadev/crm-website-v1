// Single place for brand, navigation and contact details.
// The brand name and domain come from next.config.mjs (BRAND_NAME, SITE_DOMAIN).
// Never hardcode the brand anywhere else; always read it from `site`.
// Phone and social links below are placeholders. Replace them before going live.

// Defined in next.config.mjs, the only place the defaults live.
const brand = process.env.BRAND_NAME;
const domain = process.env.SITE_DOMAIN;
const productName = `${brand} CRM`;

export const site = {
  // Company / brand (BRAND_NAME)
  brand,
  // Product: brand + " CRM"
  name: productName,
  // Word shown as the coloured accent in the logo after the brand.
  productWord: 'CRM',
  domain,
  tagline: 'The admissions and revenue CRM for education businesses',
  description: `${productName} runs your whole learner journey in one place: lead capture, counsellor workflows, WhatsApp automation, cohort management, payments and EMI, certificates, reports and enterprise-grade security.`,
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  parent: { name: brand, url: `https://www.${domain}` },
  contact: {
    email: `crm@${domain}`,
    phone: '+91 00000 00000',
    address: `${brand}, Jodhpur, Rajasthan, India`,
    hours: 'Mon to Sat, 10:00 AM to 7:00 PM IST',
  },
  socials: [
    { label: 'LinkedIn', href: '#', icon: 'linkedin' },
    { label: 'X', href: '#', icon: 'twitter' },
    { label: 'YouTube', href: '#', icon: 'youtube' },
    { label: 'Instagram', href: '#', icon: 'instagram' },
  ],
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Product', href: '/product' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms and Conditions', href: '/terms-and-conditions' },
  ],
};
