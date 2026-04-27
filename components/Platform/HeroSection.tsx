import { ArrowRight } from "lucide-react";
import PrimaryLinkButton from "../ui/PrimaryLinkButton";
import SecondaryLinkButton from "../ui/SecondaryLinkButton";
import PillSectionBadge from "../ui/PillSectionBadge";

const stats = [
  { label: "API STANDARDS", value: "HL7 FHIR R4" },
  { label: "IDENTITY", value: "NIN / BVN" },
  { label: "SECURITY", value: "AES-256 + TLS 1.3" },
  { label: "ARCHITECTURE", value: "OpenHIE" },
  { label: "UPTIME SLA", value: "99.9%" },
  { label: "DATA STANDARDS", value: "ICD-10/11" },
];

const HeroSection = () => {
  return (
    <header className="relative pt-15 md:pt-28 pb-0 overflow-hidden bg-[#F8F6FF]">
      {/* Background glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-150 h-100 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-304 mx-auto px-4 text-center relative z-10">
        <div>
          <PillSectionBadge text="The Platform" size={18.66} />

          <h1 className="text-4xl text-[#353535] md:text-6xl lg:text-[93.27px] font-extrabold leading-tight mb-6">
            Infrastructure for a
            <br />
            <span className="text-[#1A56FF]">Healthier Nigeria</span>
          </h1>

          <p className="text-[#4A5360] max-w-4xl mx-auto text-base md:text-lg lg:text-[23.99px] mb-8 leading-relaxed">
            CEHR is built on three interlocking pillars — a Health Information
            Exchange, a National Digital Health System, and a secure
            NIN-enriched identity layer — forming the most comprehensive health
            data infrastructure ever deployed in Africa.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-20 md:mb-32">
            <PrimaryLinkButton
              href="/"
              className="w-full sm:w-fit"
              icon={<ArrowRight />}
            >
              Request API Access
            </PrimaryLinkButton>
            <SecondaryLinkButton
              href="/"
              className="w-full sm:w-fit"
              variant={true}
            >
              Read Architecture Docs
            </SecondaryLinkButton>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-[#080D30] backdrop-blur">
        <div className=" mx-auto px-4 py-5 grid grid-cols-3 md:grid-cols-6 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-[#94A3B8] text-[10px] lg:text-[15.99px] uppercase tracking-wider mt-1">
                {stat.label}
              </div>
              <div className="text-foreground font-semibold text-sm lg:text-[18.66px]">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
