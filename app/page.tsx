import Hero from "@/components/Hero";
import ToursSection from "@/components/ToursSection";
import BehindTheLens from "@/components/BehindTheLens";
import OutboundBanner from "@/components/OutboundBanner";
import TestimonialsSection from "@/components/TestimonialsSection";
import PopularDestinations from "@/components/PopularDestinations";

export default function Home() {
  return (
    <>
      <Hero />
      <BehindTheLens />
      <OutboundBanner />
      <PopularDestinations />
      <ToursSection />
      <TestimonialsSection />
    </>
  );
}
