import type { Metadata } from 'next';
import { RecognitionCard, SectionHeader } from '@/components/public/ui';
import { getPublicAchievements } from '@/lib/public-data';

export const metadata: Metadata = {
  title: 'Recognition',
  description: 'Awards, competitions and events — including Best Innovator at the 2026 Motion National Finals.',
};

export default async function RecognitionPage() {
  const items = await getPublicAchievements();
  return (
    <div className="container pb-24 pt-14 md:pt-20">
      <SectionHeader as="h1" eyebrow="Recognition" title="Awards & events" description="Competitions I’ve won and events I’ve taken part in, with photos and the original coverage." />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:gap-6">
        {items.map(item => <RecognitionCard key={item.slug} item={item} />)}
      </div>
    </div>
  );
}
