import { Capabilities } from "@/components/public-health/Capabilities";
import HeroSection from "@/components/public-health/HeroSection";
import { PrivacyBanner } from "@/components/public-health/PrivacyBanner";
import { Stakeholders } from "@/components/public-health/Stakeholders";
import { StateCoverage } from "@/components/public-health/StateCoverage";
import SurveillanceDashboard from "@/components/public-health/SurveillanceDashboard";

const PublicHealth = () => {
  return (
    <>
      <HeroSection />
      <SurveillanceDashboard />
      <StateCoverage />
      <Capabilities />
      <Stakeholders />
      <PrivacyBanner />
    </>
  );
};

export default PublicHealth;
