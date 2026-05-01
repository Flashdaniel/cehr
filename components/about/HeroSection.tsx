import Image from "next/image";
import PillSectionBadge from "../ui/PillSectionBadge";

const stats = [
  { value: "2020", label: "Founded" },
  { value: "200+", label: "Accredited Hospitals" },
  { value: "1M+", label: "Patient Records" },
  { value: "36", label: "States Covered" },
];

const HeroSection = () => (
  <section className="overflow-hidden bg-[#F8F6FF]">
    <div className="relative min-h-125 lg:min-h-107.5 px-4 max-w-304 mx-auto">
      <div className="relative z-10 py-10 md:py-12 lg:py-14 lg:pt-24">
        <div className="lg:max-w-148">
          <div className="text-center lg:text-left">
            <PillSectionBadge text="Our Mission" size={14.15} />
            <h1 className="font-display mt-8 text-[#333D4B] text-[36px] font-bold leading-[1.04] sm:text-[38px] lg:text-[64.67px]">
              Building the health
              <br className="hidden lg:block" /> infrastructure for
              <br />
              <span className="text-[#1A56FF] max-w-2xs">
                200 million Nigerians
              </span>
            </h1>
            <p className="mt-10 lg:mt-15 max-w-117 text-[12px] mx-auto lg:mx-0 lg:text-[18.19px] leading-[1.65] text-[#1E293B]">
              CEHR is Nigeria&#39;s national digital health exchange — a
              government-mandated, open-standard platform that gives every
              citizen a lifelong health record and every clinician the
              information they need to deliver safe, effective care.
            </p>
          </div>

          <blockquote className="mt-5 max-w-110 border-l-[4.04px] mx-auto lg:mx-0 border-[#1A56FF] pl-5">
            <p className="text-[12px] italic leading-relaxed text-[#314158] md:text-[13px] lg:text-[16.17px]">
              &#34;No Nigerian should die because their medical history was
              unavailable.&#34;
            </p>
            <a
              href="#about"
              className="mt-1 inline-block text-[10px] lg:text-[14.15px] font-bold uppercase tracking-[0.14em] text-[#F59E0B] hover:underline"
            >
              — CEHR Vision Statement
            </a>
          </blockquote>
        </div>
      </div>

      <Image
        src="/about-hero-photo-cropped.png"
        width={1767}
        height={1147}
        alt="Nigerian patient and clinician reviewing health records on mobile phones"
        className="absolute -bottom-px right-0 hidden w-[75vw] max-w-197.5 object-contain lg:block lg:right-[-3vw] xl:right-[calc((100vw-1400px)/2-48px)]"
        loading="eager"
      />
    </div>

    <div className="bg-[#080D30]">
      <div className="mx-auto max-w-304">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="px-4 py-6 text-center text-brand-foreground md:py-7"
            >
              <div className="font-display text-2xl font-bold md:text-[28px] lg:text-[40.42px]">
                {s.value}
              </div>
              <div className="mt-1.5 text-[9px] lg:text-[14.15px] font-medium uppercase tracking-[0.18em] text-[#94A3B8] md:text-[10px]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
