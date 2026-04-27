import { Globe } from "lucide-react";
import PillSectionBadge from "../ui/PillSectionBadge";

const states = [
  {
    name: "Lagos",
    facilities: "42",
    records: "284K",
    badge: "Alert" as const,
  },
  { name: "Kano", facilities: "32", records: "198K", badge: null },
  { name: "FCT Abuja", facilities: "28", records: "176K", badge: null },
  {
    name: "Rivers",
    facilities: "24",
    records: "148K",
    badge: "Alert" as const,
  },
  { name: "Ogun", facilities: "19", records: "118K", badge: null },
  { name: "Kaduna", facilities: "18", records: "112K", badge: null },
];

export const StateCoverage = () => {
  return (
    <section className="py-24 relative bg-[#0D1140] px-4">
      <div className="max-w-304 mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <PillSectionBadge text="Coverage" size={17.04} />
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[57.39px] font-bold tracking-tight">
            State-by-state health intelligence
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="absolute w-50 rounded-full top-36 bottom-20 bg-[#1A56FF]/10 blur-2xl left-[50%] -translate-x-[50%] "></div>
          {states.map((s) => (
            <div
              key={s.name}
              className="group z-1 bg-white/5 p-5 text-left transition-all border-[0.98px] border-white/10 rounded-[19.68px] hover:border-[#1A56FF]/40 hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base lg:text-[19.68px] font-semibold">
                      {s.name}
                    </h3>
                    {s.badge && (
                      <span className="inline-flex items-center rounded-[33018062px] bg-[#FF6467]/20 text-[#FF6467] px-1.5 py-0.5 text-[10px] lg:text-[14.76px] font-semibold uppercase tracking-wider">
                        {s.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs lg:text-[14.76px] text-[#94A3B8]">
                    {s.facilities} facilities · {s.records} records
                  </p>
                </div>
                <span className="flex p-2 items-center justify-center ring-1 ring-[#1A56FF]/15  group-hover:ring-[#1A56FF]/40 rounded-full bg-[#1A56FF]/15 text-[#1A56FF] transition-colors group-hover:bg-[#1A56FF]/20">
                  <Globe size={24.600414276123047} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
