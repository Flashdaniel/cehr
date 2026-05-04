import { ArrowLeft, Play } from "lucide-react";
import { steps, stepDot } from "./data";
import PillSectionBadge from "../ui/PillSectionBadge";
import Link from "next/link";
import { ibmPlexMono } from "@/fonts/fonts";
import PrimaryLinkButton from "../ui/PrimaryLinkButton";
import SecondaryLinkButton from "../ui/SecondaryLinkButton";

export const HeroSection = () => (
  <section className="relative overflow-hidden px-4">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.18),transparent_60%)]" />
    <div className="max-w-304 mx-auto relative py-20 text-center md:py-28">
      <PillSectionBadge text="Patient Onboarding Guide" size={18.67} />
      <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-[93.33px]">
        Your health record,{" "}
        <span className="block text-[#1A56FF]">set up in 4 steps</span>
      </h1>
      <p className="mx-auto mt-6 max-w-4xl text-base text-[#94A3B8] md:text-lg lg:text-[24.01px]">
        Getting started with CEHR takes less than 10 minutes. Follow this guide
        to create your lifelong digital health identity — completely free for
        every Nigerian.
      </p>

      <div className="mx-auto mt-10 grid max-w-226 grid-cols-1 gap-3 sm:grid-cols-2">
        {steps.map((s, i) => (
          <Link
            href="."
            key={s.n}
            className="flex items-center justify-between rounded-full border-white/20 bg-white/5 border-[1.07px] px-[21.34px] py-3 text-left text-sm transition hover:border-[#1A56FF]/20"
          >
            <span className="flex items-center gap-2.5">
              <span
                className={`${ibmPlexMono.className} antialiased text-xs lg:text-[16px] font-semibold text-[#94A3B8]`}
              >
                0{i + 1}.
              </span>
              <span className="text-sm lg:text-[18.67px] font-medium text-foreground">
                {s.title}
              </span>
            </span>
            <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold lg:text-[16px] text-[#1A56FF]">
              {s.duration}
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <SecondaryLinkButton
          href="#steps"
          icon={<ArrowLeft size={16} />}
          IconPosition="left"
        >
          Back to Patients
        </SecondaryLinkButton>
        <PrimaryLinkButton
          href="."
          icon={<Play size={16} />}
          IconPosition="left"
        >
          Start the Guide
        </PrimaryLinkButton>
      </div>

      <div className="mx-auto mt-14 lg:mt-30 flex max-w-6xl flex-wrap items-center lg:justify-center gap-3 gap-x-8 overflow-x-auto text-sm md:gap-x-12">
        {steps.map((s, i) => (
          <div
            key={s.n}
            className="flex flex-shrink-0 items-center gap-2 text-muted-foreground"
          >
            <span
              className={`flex py-1 px-3 items-center justify-center rounded-full text-xs lg:text-[16px] font-bold text-white ${stepDot[s.color]}`}
            >
              {i + 1}
            </span>
            <span className="lg:max-w-[180px] text-left font-medium text-foreground/80">
              {s.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);
