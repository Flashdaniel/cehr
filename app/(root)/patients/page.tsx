import CallToAction from "@/components/Patients/CallToAction";
import Faq from "@/components/Patients/Faqs";
import Features from "@/components/Patients/Features";
import GettingStarted from "@/components/Patients/GettingStarted";
import HeroSection from "@/components/Patients/HeroSection";
import PrivacyPromise from "@/components/Patients/PrivacyPromise";

function Patients() {
  return (
    <>
      <HeroSection />
      <Features />
      <GettingStarted />
      <PrivacyPromise />
      <Faq />
      <CallToAction />
    </>
  );
}

export default Patients;
