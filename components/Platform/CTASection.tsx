import { ArrowRight } from "lucide-react";
import PrimaryLinkButton from "../ui/PrimaryLinkButton";
import SecondaryLinkButton from "../ui/SecondaryLinkButton";

const CTASection = () => {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-linear-to-br from-[#0D1140] to-[#0D1140]">
      {/* Gradient light background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <div>
          <h2 className="text-3xl md:text-5xl lg:text-[62.18px] font-bold text-white mb-4">
            Ready to integrate with CEHR?
          </h2>
          <p className="text-white/70 max-w-240 mx-auto mb-8 text-sm lg:text-[21.32px] ">
            Join 200+ facilities already connected. Our integration team will
            guide you from onboarding to go-live.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryLinkButton
              href="/"
              icon={<ArrowRight />}
              className="w-full md:w-fit"
            >
              Get API Keys
            </PrimaryLinkButton>
            <SecondaryLinkButton href="/" className="w-full md:w-fit">
              Talk to integration team
            </SecondaryLinkButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
