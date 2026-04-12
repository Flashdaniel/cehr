import { Shield, Lock, Database, FileText } from "lucide-react";
import Image from "next/image";

const features = [
  { icon: Lock, label: "Consent-based access" },
  { icon: FileText, label: "Full audit trail" },
  { icon: Shield, label: "Verified providers only" },
  { icon: Database, label: "Anonymized public health data" },
];

const DataControlSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-[40px] font-bold text-[#0D1140] mb-4">
              Your data. Your control.
            </h2>
            <p className="text-[#94A3B8] mb-8 max-w-lg leading-relaxed">
              CEHR is built on a consent-first model. No provider sees your
              records without your explicit approval. Every access is logged,
              traceable, and visible to you.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {features.map((f) => (
                <div
                  key={f.label}
                  className="flex items-center gap-3 py-3 rounded-lg bg-transparent"
                >
                  <span className="bg-[#1A56FF1A]/90 p-2 rounded-[10px]">
                    <f.icon className="w-5 h-5 text-primary shrink-0" />
                  </span>
                  <p className="text-sm text-[#0D1140] lg:max-w-50 font-semibold">
                    {f.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <Image
              src="/phone-mockup.png"
              alt="CEHR App Data Control"
              loading="lazy"
              width={320}
              height={600}
              className="drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataControlSection;
