import PillSectionBadge from "../ui/PillSectionBadge";
import Image from "next/image";
// import { Button } from "@/components/ui/button";

const partners = [
  {
    icon: "/icons/state-MoH.png",
    name: "Federal Ministry of Health",
    tag: "Government",
  },
  { icon: "/icons/ncdc.png", name: "NCDC", tag: "Government" },
  { icon: "/icons/nhis.png", name: "NHIS", tag: "Government" },
  {
    icon: "/icons/who.png",
    name: "World Health Organization",
    tag: "International",
  },
  {
    icon: "/icons/gates.png",
    name: "Bill & Melinda Gates Foundation",
    tag: "Philanthropic",
  },
  { icon: "/icons/usaid.png", name: "USAID", tag: "International" },
  {
    icon: "/icons/diagnostic-labs.png",
    name: "Wellcome Trust",
    tag: "Philanthropic",
  },
  {
    icon: "/icons/african-dev-bank.png",
    name: "African Development Bank",
    tag: "Financial",
  },
];

const Partners = () => (
  <section className="bg-[#080D30] py-24">
    <div className="max-w-304 mx-auto px-4">
      <div className="mx-auto mb-14 text-center">
        <PillSectionBadge text="Partners" size={14.15} />
        <h2 className="mt-4 font-display text-3xl lg:text-[48.51px] font-bold text-brand-foreground md:text-5xl">
          Supported by government, funded by the world
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {partners.map(({ icon: Icon, name, tag }) => (
          <div
            key={name}
            className="bg-white/5 border-[0.81px] border-white/10 flex flex-col items-center gap-2 px-4 py-6 text-center rounded-[16.17px]"
          >
            <Image src={Icon} alt="none" width={40} height={40} />
            <div className="text-sm lg:text-[14.15px] mt-2 font-semibold text-brand-foreground">
              {name}
            </div>
            <div className="text-[11px] lg:text-[12.13px] uppercase tracking-wider text-[#94A3B8]">
              {tag}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Partners;
