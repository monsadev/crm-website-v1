import { BookDemoContent } from '@/components/sections/demo/BookDemoContent';
import { site } from '@/config/site';

export const metadata = {
  title: 'Book a Demo',
  description: `Book a free, personalised 30 minute demo of ${site.name}. Pick the modules you care about and a time that suits you.`,
  alternates: { canonical: '/book-demo' },
};

export default function BookDemoPage() {
  return <BookDemoContent />;
}
