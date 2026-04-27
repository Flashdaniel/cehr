import CTASection from "@/components/Home/CTASection";
import DashboardPreview from "@/components/Home/DashboardPreview";
import DataControlSection from "@/components/Home/DataControlSection";
import EcosystemSection from "@/components/Home/EcosystemSection";
import PlatformSection from "@/components/Home/PlatformSection";
import ProblemSection from "@/components/Home/ProblemSection";
import ProcessSection from "@/components/Home/ProcessSection";
import RoadmapSection from "@/components/Home/RoadmapSection";
import StatsBar from "@/components/Home/StatsBar";
import PrimaryLinkButton from "@/components/ui/PrimaryLinkButton";
import SecondaryLinkButton from "@/components/ui/SecondaryLinkButton";
import { ArrowRight, CirclePlay } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <div>
          <ProblemSection />
          <PlatformSection />
          <ProcessSection />
          <StatsBar />
          <EcosystemSection />
          <DashboardPreview />
          <DataControlSection />
          <RoadmapSection />
          <CTASection />
        </div>
      </main>
    </>
  );
}

function Header() {
  type PlatformStatus = {
    numbers: string;
    label: string;
  };

  const platformStatuses: PlatformStatus[] = [
    { numbers: "200+", label: "Facilities" },
    { numbers: "1M+", label: "Patient Records" },
    { numbers: "36", label: "States Coverage (Phase 2)" },
  ];

  return (
    <header className="bg-[#0D1140] w-full">
      <div className="hero w-full pt-15 max-w-304 mx-auto overflow-hidden relative">
        {/* Image Container - Positioned on hero div for right edge alignment */}
        <div className="hidden lg:flex absolute inset-0 left-auto -right-[8%] items-end justify-end">
          <div className="absolute inset-0 pointer-events-none w-[40%] h-full bg-linear-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
          <Image
            src="/cehr-mobil-view.png"
            alt="CEHR Hero Image"
            className="w-full h-full object-contain object-bottom"
            width={785}
            height={774}
            priority
          />
        </div>

        {/* Content Container - Respects max-w-304 with proper margins */}
        <div className="hero-content w-full max-w-304 mx-auto px-3 sm:px-4 md:px-6 lg:px-8 flex-col lg:flex-row-reverse gap-6 sm:gap-7 md:gap-8 lg:gap-12 h-full relative py-8 sm:py-10 md:py-12 lg:py-0 z-10">
          <div className="flex-1 lg:gap-6 lg:self-start mb-6 sm:mb-8 md:mb-10 lg:mb-0 text-center sm:text-center md:text-center lg:text-left flex flex-col items-center lg:items-start relative z-10 max-w-2xl lg:max-w-none">
            <span className="badge px-2.5 sm:px-3 md:px-4 lg:px-5 py-1.5 sm:py-2 md:py-2.5 lg:py-5 rounded-full bg-[#1A56FF] text-white mb-3 sm:mb-4 md:mb-5 lg:mb-4 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-xs md:text-sm lg:text-base w-fit">
              <Image
                src="/icons/ng.png"
                alt="Nigeria's Flag"
                width={14}
                height={18}
                className="sm:w-4 sm:h-5 md:w-5 md:h-6 lg:w-6 lg:h-8"
              />{" "}
              <span className="font-medium leading-4 sm:leading-5">
                Nigeria&#39;s National Health Infrastructure
              </span>
            </span>
            <h1 className="text-2.5xl sm:text-3.5xl md:text-4xl lg:text-5xl xl:text-[72px] leading-snug sm:leading-tight md:leading-tight lg:leading-tight xl:leading-[79.2px] font-bold mb-3 sm:mb-4 md:mb-5 lg:mb-0">
              One Record.
              <br />
              <span className="text-[#1A56FF]">Every Nigerian.</span>
              <br />
              Everywhere.
            </h1>
            <p className="py-0 text-[#94A3B8] lg:max-w-xl text-xs sm:text-sm md:text-base lg:text-[18px] leading-relaxed sm:leading-relaxed md:leading-relaxed lg:leading-[29.25px] mb-5 sm:mb-6 md:mb-7 lg:mb-0 max-w-2xl">
              CEHR connects hospitals, empowers patients with lifelong medical
              records, and enables real-time public health intelligence — across
              every state in Nigeria.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 lg:gap-4 mb-6 sm:mb-7 md:mb-8 lg:mb-0 justify-center lg:justify-start w-full">
              <PrimaryLinkButton
                className="font-semibold text-xs sm:text-xs md:text-sm lg:text-base w-full sm:w-auto"
                href="/"
                icon={<ArrowRight />}
              >
                Explore the Platform
              </PrimaryLinkButton>
              <SecondaryLinkButton
                className="font-semibold text-xs sm:text-xs md:text-sm lg:text-base w-full sm:w-auto"
                href="/"
                icon={<CirclePlay />}
              >
                Watch How It Works
              </SecondaryLinkButton>
            </div>
            <div className="flex max-w-200 mx-auto lg:mx-0 mb-20 gap-3 sm:gap-4 md:gap-6 lg:gap-10 mt-6 sm:mt-7 md:mt-8 lg:mt-10 pt-4 sm:pt-5 md:pt-6 lg:pt-0 border-t sm:border-t-0 border-white/10 justify-center lg:justify-start w-full">
              {platformStatuses.map((status, index) => (
                <div
                  key={index}
                  className="flex flex-col border-r-2 p-3 border-white/20 sm:pr-4 md:pr-6 lg:pr-10 last:border-0 text-center sm:text-left"
                >
                  <p className="text-lg sm:text-xl md:text-2xl lg:text-[20px] font-bold mb-0.5">
                    {status.numbers}
                  </p>
                  <p className="text-xs sm:text-xs md:text-sm lg:text-[14px] text-[#94A3B8] leading-tight">
                    {status.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
