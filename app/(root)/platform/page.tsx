import CTASection from "@/components/Platform/CTASection";
import DataFlowSection from "@/components/Platform/DataFlowSection";
import HeroSection from "@/components/Platform/HeroSection";
import IntegrationSection from "@/components/Platform/IntegrationSection";
import PillarsSection from "@/components/Platform/PillarsSection";
import SecuritySection from "@/components/Platform/SecuritySection";

const Platform = () => {
  return (
    <>
      <HeroSection />
      <PillarsSection />
      <DataFlowSection />
      <IntegrationSection />
      <SecuritySection />
      <CTASection />
    </>
  );
};

export default Platform;
