import TourDetailClient from '@/components/TourDetailClient';
import { tours as defaultInboundTours, outboundTours as defaultOutboundTours } from '@/lib/data';

export const dynamicParams = false;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const allTours = [...defaultInboundTours, ...defaultOutboundTours];
  return allTours.map((tour) => ({
    id: tour.id,
  }));
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <TourDetailClient id={id} />;
}
