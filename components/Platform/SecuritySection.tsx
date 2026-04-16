import { Shield, Lock, Server, Activity, CodeXml } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: Lock,
    text: "AES-256 encryption at rest",
  },
  {
    icon: Shield,
    text: "TLS 1.3 in transit",
  },
  {
    icon: Activity,
    text: "Full audit logging",
  },
  {
    icon: Server,
    text: "Data residency in Nigeria",
  },
  {
    icon: CodeXml,
    text: "NDPR & ISO 27001 compliant",
  },
];

const SecuritySection = () => {
  return (
    <section className="bg-[#F1F7FF] py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 border border-primary/20">
              Security & Compliance
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4">
              Enterprise-grade
              <br />
              security at every layer
            </h2>
            <p className="text-[#45556C] text-sm leading-relaxed mb-8">
              CEHR meets Nigeria&#39;s NDPR requirements and aligns with
              international healthcare data standards including HIPAA and ISO
              27001. Patient data is encrypted at rest and in transit, with full
              audit trails.
            </p>

            <div className="space-y-4">
              {features.map((feature) => (
                <div key={feature.text} className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center bg-[#1A56FF]/15 text-[#1A56FF]`}
                  >
                    <feature.icon size={16} />
                  </div>
                  <span className="text-[#45556C] text-sm">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <Image
                src="/padlock.png"
                alt="Enterprise security padlock"
                // className="w-64 h-64 md:w-80 md:h-80 object-contain"
                width={4095}
                height={4095}
              />
              <div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full pointer-events-none"
                style={{
                  width: "374px",
                  height: "31px",
                  backgroundColor: "#40404059",
                  filter: "blur(24.6px)",
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
