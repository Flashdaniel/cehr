import { Check, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const compliance = [
  "k-Anonymity applied",
  "Differential privacy",
  "LGA-level aggregation minimum",
  "NDPR Article 26 compliant",
];

export const PrivacyBanner = () => {
  return (
    <section className="py-24 bg-[#080D30] px-4">
      <div className="max-w-304 mx-auto">
        <div className="bg-[#1A56FF]/10 p-8 md:p-10 mx-auto max-w-[1108.85px] rounded-[21.32px] border-[1.07] border-[#1A56FF]/30">
          <div className="text-center max-w-216 mx-auto">
            <div className="mx-auto  w-fit">
              <Image
                src="/icons/anonymised-padlock.png"
                alt="none"
                width={40}
                height={40}
              />
            </div>
            <h3 className="mt-4 text-xl lg:text-[26.66px] font-bold">
              All public health data is fully anonymised
            </h3>
            <p className="mt-3 text-sm lg:text-[21.32px] text-[#94A3B8] leading-relaxed">
              No individual patient is ever identifiable in public health
              outputs. Data is aggregated at the LGA level with k-anonymity and
              differential privacy applied before any release.
            </p>
            <div className="mt-6 flex flex-wrap items-center md:justify-center gap-x-6 gap-y-2">
              {compliance.map((c) => (
                <div
                  key={c}
                  className="inline-flex items-center gap-1.5 text-xs lg:text-[18.66px] text-[#CBD5E1]"
                >
                  <CheckCircle2 size={21.32} className="text-[#1A56FF]" />
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
