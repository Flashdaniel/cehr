import { ibmPlexMono } from "@/fonts/fonts";
import Image from "next/image";
import PillSectionBadge from "../ui/PillSectionBadge";

const stats = [
  {
    icon: "/icons/hospital.png",
    value: "200+",
    label: "Health Facilities",
    color: "text-primary",
  },
  {
    icon: "/icons/pharmacies.png",
    value: "1,400+",
    label: "Pharmacies",
    color: "text-orange-accent",
  },
  {
    icon: "/icons/diagnostic-labs.png",
    value: "320+",
    label: "Diagnostic Labs",
    color: "text-cyan-accent",
  },
  {
    icon: "/icons/state-MoH.png",
    value: "12",
    label: "State Health Systems",
    color: "text-primary",
  },
  {
    icon: "/icons/insurance.png",
    value: "8",
    label: "Insurance Platforms",
    color: "text-green-accent",
  },
  {
    icon: "/icons/ngo-partners.png",
    value: "45+",
    label: "NGO Partners",
    color: "text-yellow-accent",
  },
];

const IntegrationSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#0D1140]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <PillSectionBadge text="Three Pillars" size={16.16} />
          <h2 className="text-3xl mt-5 md:text-4xl lg:text-[53.86px] font-extrabold text-foreground">
            Connected across Nigeria&#39;s health ecosystem
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/5 border border-white/10 rounded-xl p-6 text-center"
            >
              <Image
                src={stat.icon}
                alt="none"
                width={42}
                height={47}
                className=" mx-auto mb-3"
              />
              <div
                className={`${ibmPlexMono.className} antialiased text-2xl lg:text-[34.63px] font-bold text-white`}
              >
                {stat.value}
              </div>
              <div className="text-[#94A3B8] text-xs lg:text-[16.16px] mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntegrationSection;
