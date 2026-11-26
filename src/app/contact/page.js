import { ContactContent } from '@/components/sections/contact/ContactContent';
import { site } from '@/config/site';

export const metadata = {
  title: 'Contact Us',
  description: `Talk to the ${site.name} team about the product, pricing, partnerships or support.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return <ContactContent />;
}
