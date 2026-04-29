import { ArrowRight, Smartphone } from "lucide-react";
import PrimaryLinkButton from "../ui/PrimaryLinkButton";

const CallToAction = () => (
  <section className="py-24 bg-[#080D30] text-center px-4">
    <div className="max-w-304 mx-auto">
      <h2 className="text-4xl md:text-5xl lg:text-[53.31px] font-bold tracking-tight mb-4 max-w-3xl mx-auto">
        Your health. Your record. Your control.
      </h2>
      <p className="text-[#94A3B8] lg:text-[21.32px] mb-8">
        Download CEHR Health — free for every Nigerian.
      </p>
      <PrimaryLinkButton
        href="."
        icon={<ArrowRight size={26.65508270263672} />}
        className="lg:w-fit mx-auto"
      >
        <span className="flex gap-2 items-center">
          <Smartphone size={26.65508270263672} /> Get the App — It&#39;s Free
        </span>
      </PrimaryLinkButton>
    </div>
  </section>
);

export default CallToAction;
