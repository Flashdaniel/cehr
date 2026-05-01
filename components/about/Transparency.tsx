import React from "react";
import PillSectionBadge from "../ui/PillSectionBadge";
import PrimaryLinkButton from "../ui/PrimaryLinkButton";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const transparencyData = [
  "Annual audit reports",
  "Data governance logs",
  "Open API specs",
  "Performance SLAs public",
];

const Transparency = () => {
  return (
    <section className="bg-[#0D1140] py-24">
      <div className="max-w-304 mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <PillSectionBadge text="Transparency" size={14.15} />
          <h3 className="mt-5 font-display text-2xl lg:text-[40.42px] font-bold text-brand-foreground md:text-4xl">
            We answer to Nigerians
          </h3>
          <p className="mt-4 text-sm text-[#94A3B8] md:text-base lg:text-[16.17px]">
            CEHR publishes quarterly transparency reports covering platform
            performance, data governance audits, incident logs, and financial
            accountability.
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-brand-mute">
            {transparencyData.map((item) => (
              <li
                key={item}
                className="flex items-center text-[#CBD5E1] lg:text-[14.15px] gap-x-2"
              >
                <CheckCircle2
                  size={16.16853141784668}
                  className="text-[#1A56FF]"
                />
                {item}
              </li>
            ))}
          </ul>
          <PrimaryLinkButton
            href="."
            icon={<ArrowRight size={20.210664749145508} />}
            className="mt-8 w-fit mx-auto"
          >
            View Transparency Reports
          </PrimaryLinkButton>
        </div>
      </div>
    </section>
  );
};

export default Transparency;
