import { ArrowRight } from "lucide-react";
import PrimaryLinkButton from "../ui/PrimaryLinkButton";
import SecondaryLinkButton from "../ui/SecondaryLinkButton";
import PillSectionBadge from "../ui/PillSectionBadge";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#0D1140] pt-15 md:pt-28 pb-15 px-4">
      {/* subtle grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" />
      <div className="max-w-304 mx-auto relative">
        <div className="mx-auto max-w-6xl text-center animate-fade-up">
          <PillSectionBadge text="Public Health Intelligence" size={18.66} />
          <div className="relative">
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[93.27px] font-bold tracking-tight leading-[1.05]">
              Detect outbreaks before
              <br />
              <span className="text-[#1A56FF]">they become crises</span>
            </h1>
            <p className="mt-6 text-base lg:text-[23.99px] text-[#94A3B8] max-w-216.25 mx-auto leading-relaxed">
              CEHR&#39;s public health layer aggregates anonymised clinical data
              from across Nigeria to give NCDC, state ministries, and global
              health partners a real-time picture of population health.
            </p>
            <div className="absolute top-0 bottom-0 w-90 left-[50%] -translate-x-[50%] bg-[#1A56FF]/10 blur-2xl rounded-full"></div>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 mb-5 md:mb-25">
            <PrimaryLinkButton
              href="/"
              className="w-full sm:w-fit"
              icon={<ArrowRight />}
            >
              Request Dashboard Access
            </PrimaryLinkButton>
            <SecondaryLinkButton href="/" className="w-full sm:w-fit">
              Download Data Catalogue
            </SecondaryLinkButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
