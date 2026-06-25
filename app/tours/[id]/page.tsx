import TourDetailClient from '@/components/TourDetailClient';
import { tours as defaultInboundTours, outboundTours as defaultOutboundTours } from '@/lib/data';
import { dummyInboundTours } from '@/lib/dummy_inbound_data';
import { dummyOutboundTours } from '@/lib/dummy_outbound_data';

export const dynamicParams = false;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const allTours = [
    ...defaultInboundTours,
    ...dummyInboundTours,
    ...defaultOutboundTours,
    ...dummyOutboundTours,
  ];
  return allTours.map((tour) => ({
    id: tour.id,
  }));
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <TourDetailClient id={id} />;
}
