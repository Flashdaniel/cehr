import { Hospital, Smartphone, ChartColumn } from "lucide-react";
import Image from "next/image";

const layers = [
  {
    icon: Hospital,
    title: "For Healthcare Providers",
    description:
      "Hospitals, clinics, labs, and pharmacies connect via secure APIs. Patient records are standardized, verified, and instantly accessible across facilities.",
    features: [
      "Unified patient medical history",
      "Medication & allergy alerts",
      "Cross-facility treatment continuity",
      "Secure provider portal",
    ],
    highlighted: false,
  },
  {
    icon: Smartphone,
    title: "For Every Nigerian",
    description:
      "A lifelong, portable personal health record in your pocket. View your diagnoses, medications, allergies, and visit history — anytime, anywhere.",
    features: [
      "Health summary dashboard",
      "Emergency access profile",
      "Consent & access control",
      "Works across all states",
    ],
    highlighted: true,
  },
  {
    icon: ChartColumn,
    title: "For Public Health Authorities",
    description:
      "Anonymized, aggregated health intelligence for NCDC, state ministries, and NGOs. Detect outbreaks before they spread.",
    features: [
      "Real-time disease surveillance",
      "Geographic heatmaps",
      "Early warning thresholds",
      "Evidence-based policy tools",
    ],
    highlighted: false,
  },
];

const PlatformSection = () => {
  return (
    <section
      id="solution"
      className="py-20 lg:py-28 bg-[#0D1140] relative overflow-hidden"
    >
      {/* Gradient light background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-4">
          <span className="text-[14px] uppercase tracking-widest text-[#1A56FF] font-semibold">
            How CEHR Works
          </span>
        </div>
        <h2 className="text-3xl lg:text-[48px] leading-[57.6px] font-bold text-foreground text-center mb-14">
          One platform. Three layers of impact.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {layers.map((layer) => (
            <div
              key={layer.title}
              className={`p-7 rounded-2xl transition-shadow ${
                layer.highlighted
                  ? "bg-white/13 border border-white/10 hover:shadow-sm shadow-white/15 scale-y-105"
                  : "bg-white/5 border border-white/10 hover:shadow-sm shadow-white/15"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mb-5 ${
                  layer.highlighted ? "bg-[#1A56FF]" : "bg-primary/30"
                }`}
              >
                <layer.icon className={`w-6 h-6 text-white`} />
              </div>
              <h3 className="font-bold text-[24px] mb-3">{layer.title}</h3>
              <p
                className={`text-[#94A3B8] mb-5 leading-relaxed text-[#94A3B8]"}`}
              >
                {layer.description}
              </p>
              <ul className="space-y-3">
                {layer.features.map((f) => (
                  <li
                    key={f}
                    className={`text-sm flex items-center gap-3  leading-relaxed`}
                  >
                    <Image
                      src="/icons/good-checked.svg"
                      alt="none"
                      width={15}
                      height={11}
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformSection;
