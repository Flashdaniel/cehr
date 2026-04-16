import { Download } from "lucide-react";
import PrimaryLinkButton from "../ui/PrimaryLinkButton";
import SecondaryLinkButton from "../ui/SecondaryLinkButton";

const CTASection = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#0D1140] text-center relative overflow-hidden">
      {/* Gradient light background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        <h2 className="text-3xl lg:text-[56px] font-bold text-primary-foreground mb-4">
          Ready to transform healthcare
          <br />
          in Nigeria?
        </h2>
        <p className="text-[#94A3B8] text-[18px] mb-8 max-w-2xl mx-auto">
          Join the facilities, providers, and institutions already building with
          CEHR.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <PrimaryLinkButton href="/" className="w-full md:w-fit">
            Request a Demo
          </PrimaryLinkButton>
          <SecondaryLinkButton
            href="/"
            icon={<Download className="w-5 h-5" />}
            className="w-full md:w-fit"
          >
            Download Overview PDF
          </SecondaryLinkButton>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
