import Image from "next/image";
import PillSectionBadge from "../ui/PillSectionBadge";

const stakeholders = [
  {
    icon: "/icons/state-MoH.png",
    title: "Federal Ministry of Health",
    desc: "National policy, resource allocation, and emergency coordination.",
  },
  {
    icon: "/icons/ncdc.png",
    title: "NCDC",
    desc: "Disease notification, outbreak investigation, and international reporting.",
  },
  {
    icon: "/icons/who.png",
    title: "WHO & UN Partners",
    desc: "IHR surveillance reporting, global surveillance, and technical assistance.",
  },
  {
    icon: "/icons/ngo-partners.png",
    title: "NGO & Research Partners",
    desc: "Anonymised datasets for academic research and program evaluation.",
  },
];

export const Stakeholders = () => {
  return (
    <section className="py-24 relative bg-[#0D1140] px-4">
      <div className="max-w-304 mx-auto">
        <div className="text-center max-w-5xl mx-auto">
          <PillSectionBadge text="Stakeholders" size={17.04} />
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[57.39px] font-bold tracking-tight">
            Who uses CEHR&#39;s public health data?
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="absolute w-50 rounded-full top-40 bottom-40 bg-[#1A56FF]/10 blur-2xl left-[50%] -translate-x-[50%] "></div>

          {stakeholders.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="bg-white/5 border-white/10 border-[0.93px] rounded-[18.64px] p-6 text-center"
              >
                <div className="mx-auto flex w-fit">
                  <Image src={Icon} alt="none" width={42} height={42} />
                </div>
                <h3 className="mt-4 text-sm lg:text-[20.97px] font-semibold">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs lg:text-[16.31px] text-[#94A3B8] leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
