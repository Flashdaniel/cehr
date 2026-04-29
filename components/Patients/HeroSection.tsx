import { Smartphone } from "lucide-react";
import PrimaryLinkButton from "../ui/PrimaryLinkButton";
import SecondaryLinkButton from "../ui/SecondaryLinkButton";
import Image from "next/image";
import PillSectionBadge from "../ui/PillSectionBadge";

const HeroSection = () => (
  <section className="relative bg-[#0D1140] pt-32 pb-24 overflow-hidden">
    <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
    <div className="max-w-304 mx-auto relative text-center lg:text-left flex flex-col lg:flex-row items-center gap-16 lg:gap-0 px-4">
      <div className="basis-full lg:basis-[60%]">
        <PillSectionBadge text="For Patients" size={18.66} />
        <h1 className="text-5xl mt-8 md:text-6xl lg:text-[95px] font-bold tracking-tight leading-[1.05] mb-6">
          Your health record, always{" "}
          <span className="text-[#1A56FF]">in your pocket..</span>
        </h1>
        <p className="text-[#94A3B8] text-lg lg:text-[23.99px] mb-8 max-w-2xl leading-relaxed">
          CEHR gives every Nigerian a free, lifelong digital health record —
          accessible on any phone, shareable with any doctor, and always under
          your control.
        </p>
        <div className="flex justify-center lg:justify-start gap-3 mb-4">
          <PrimaryLinkButton
            href="."
            icon={<Smartphone size={26.65508270263672} />}
            IconPosition="left"
          >
            Download the App
          </PrimaryLinkButton>
          <SecondaryLinkButton href=".">Learn How It Works</SecondaryLinkButton>
        </div>
        <p className="text-xs text-[#94A3B8] lg:text-[18.66px]">
          Free for all Nigerians · Available on iOS & Android · No data sold,
          ever
        </p>
      </div>
      <div className="relative basis-full lg:basis-[40%]">
        <div className="absolute inset-0 shadow-glow rounded-3xl" />
        <Image
          src="/app-mockup.jpg"
          alt="CEHR mobile app"
          width={1024}
          height={1280}
          className="relative rounded-3xl w-full"
        />
      </div>
    </div>
  </section>
);

export default HeroSection;
