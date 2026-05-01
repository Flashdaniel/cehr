import { Heart, FileCode2, Scale, Users, Globe, Shield } from "lucide-react";
import PillSectionBadge from "../ui/PillSectionBadge";

const values = [
  {
    icon: Heart,
    title: "Patient First",
    body: "Every decision we make starts with a single question: does this make care better for Nigerians?",
  },
  {
    icon: Shield,
    title: "Trust & Privacy",
    body: "Health data is the most sensitive data there is. We protect it with world-class security and absolute transparency.",
  },
  {
    icon: Globe,
    title: "Universal Access",
    body: "CEHR must work in Lagos and in Kebbi. On 5G and on 2G. For the wealthy and the underserved alike.",
  },
  {
    icon: FileCode2,
    title: "Open Standards",
    body: "We build on open standards — FHIR, OpenHIE, HL7 — to ensure no one is locked in and everyone can contribute.",
  },
  {
    icon: Scale,
    title: "Accountability",
    body: "We answer to Nigerians. All CEHR data practices, audits, and performance metrics are publicly reported.",
  },
  {
    icon: Users,
    title: "Inclusion by Design",
    body: "Accessible interfaces, 9 local language support (coming), and offline-first design for areas with limited connectivity.",
  },
];

const Values = () => (
  <section id="about" className="bg-[#0D1140] pt-20 md:pt-28 px-4">
    <div className="max-w-304 mx-auto">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <PillSectionBadge text="Our Values" size={14.15} />
        <h2 className="mt-4 font-display text-3xl font-bold text-brand-foreground md:text-[40px] lg:text-[48.51px]">
          What we believe in
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {values.map(({ icon: Icon, title, body }) => (
          <article
            key={title}
            className="bg-white/5 border-white/10 border-[0.81px] rounded-[16.17px] p-6 transition-all hover:border-[#1A56FF]/40"
          >
            <div className="grid w-fit p-[12.13px] place-items-center rounded-lg bg-[#1A56FF]/15 text-[#1A56FF]">
              <Icon size={24.252798080444336} className="" />
            </div>
            <h3 className="mt-4 font-display text-[15px] lg:text-[18.19px] font-semibold">
              {title}
            </h3>
            <p className="mt-1.5 text-[13px] lg:text-[14.15px] leading-relaxed text-[#94A3B8]">
              {body}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Values;
