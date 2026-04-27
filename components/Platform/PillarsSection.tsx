import { Database, Shield, Network, CheckCircle2 } from "lucide-react";
import { ibmPlexMono } from "@/fonts/fonts";
import PillSectionBadge from "../ui/PillSectionBadge";

const pillars = [
  {
    icon: Network,
    iconColor: "text-[#1A56FF]",
    iconBackground: "bg-[#1A56FF]/12.5",
    borderColor: "border-[#1A56FF]",
    title: "Health Information Exchange (HIE)",
    description:
      "The backbone of CEHR — a standards-based, interoperable network that connects every registered health facility in Nigeria. Built on HL7 FHIR R4 and OpenHIE architecture.",
    features: [
      "HL7 FHIR R4-native data exchange",
      "Real-time patient matching via NIN",
      "Cross-facility patient record aggregation",
      "Lab, pharmacy & radiology integration",
      "Consent-based data sharing",
      "99.9% uptime SLA for critical facilities",
    ],
  },
  {
    icon: Database,
    iconColor: "text-[#7C3AED]",
    iconBackground: "bg-[#7C3AED]/12.5",
    borderColor: "border-[#7C3AED]",
    title: "National Digital Health Information System (NDHIS)",
    description:
      "A unified health data repository that aggregates anonymized data from every point of care, powering evidence-based policy, outbreak detection, and resource allocation.",
    features: [
      "Aggregate disease surveillance dashboards",
      "State & LGA level health indicators",
      "WHO ICD-10/11 coding standards",
      "DHIS2 integration layer",
      "Maternal & child health tracking",
      "Non-communicable disease registries",
    ],
  },
  {
    icon: Shield,
    iconColor: "text-[#059669]",
    iconBackground: "bg-[#059669]/12.5",
    borderColor: "border-[#059669]",
    title: "NIN Integration & Digital Identity",
    description:
      "Every Nigerian's health record anchored to their National Identification Number — ensuring a single, authoritative patient identity that travels with them for life.",
    features: [
      "NIMC NIN verification API",
      "Biometric-linked patient matching",
      "De-duplication engine (99.7% accuracy)",
      "Emergency access without NIN fallback",
      "Patient-controlled identity tokens",
      "ISO/IEC 27001 identity standards",
    ],
  },
];

const PillarsSection = () => {
  return (
    <section className="bg-[#0D1140] py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <PillSectionBadge text="Three Pillars" size={16.28} />
          <h2 className="text-3xl md:text-4xl mt-5 lg:text-[54.25px] font-bold text-section-light-foreground">
            How the platform is structured
          </h2>
        </div>

        <div className="space-y-6 mx-auto">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className={`bg-[#1A56FF]/10 rounded-2xl border-[0.93px] border-l-[2.79px] ${pillar.borderColor} p-6 md:p-8`}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div>
                    <span
                      className={`${ibmPlexMono.className} antialiased text-[10px] lg:text-[13.95px] font-normal uppercase ${pillar.iconColor}`}
                    >
                      Pillar 0{i + 1}
                    </span>
                  </div>
                  <div>
                    <span
                      className={`${pillar.iconBackground} p-[16.28px] mt-3 mb-4 inline-block rounded-[18.61px]`}
                    >
                      <pillar.icon className={`${pillar.iconColor}`} />
                    </span>
                  </div>
                  <h3
                    className={`text-xl lg:text-[27.91px] font-bold text-white ${pillar.title.split(" ").includes("(NDHIS)") && "md:max-w-sm"} mb-3`}
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-[#94A3B8] max-w-[565.13px] text-sm lg:text-[18.61px] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <ul className="grid grid-cols-1 h-fit gap-y-3 sm:grid-cols-2 gap-2">
                  {pillar.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start max-w-65 gap-2 text-sm lg:text-[16.28px] text-muted-foreground"
                    >
                      <CheckCircle2
                        size={23.25643539428711}
                        className={`${pillar.iconColor} mt-0.5 shrink-0`}
                      />
                      <span className="text-[#CBD5E1]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PillarsSection;
