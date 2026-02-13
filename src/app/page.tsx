import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import FleetPreview from "@/components/home/FleetPreview";
import DestinationHighlights from "@/components/home/DestinationHighlights";
import ServicesOverview from "@/components/home/ServicesOverview";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FleetPreview />
      <ServicesOverview />
      <DestinationHighlights />
      <CTASection />
    </>
  );
}
