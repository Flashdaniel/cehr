import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const personas = [
  {
    image: "/personPatient.jpg",
    title: "Patient",
    description:
      "Amaka moved from Enugu to Lagos. Her new doctor accessed her full history — including a penicillin allergy — in 30 seconds.",
    link: "See Patient Experience",
  },
  {
    image: "/personDoctor.jpg",
    title: "Healthcare Provider",
    description:
      "Dr. Musa no longer orders duplicate lab tests. He sees every prior result before making clinical decisions.",
    link: "See Provider Portal",
  },
  {
    image: "/personNurse.jpg",
    title: "Public Health Authority",
    description:
      "The NCDC dashboard flagged a cholera cluster in Kano 11 days earlier than traditional reporting would have.",
    link: "See Analytics Dashboard",
  },
];

const EcosystemSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#F4F6FB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2 className="text-3xl lg:text-[48px] leading-relaxed font-bold text-[#0D1140] text-center mb-14">
          Built for everyone in the health ecosystem.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {personas.map((persona) => (
            <div
              key={persona.title}
              className="rounded-2xl bg-white border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow group"
            >
              <div className="h-48 overflow-hidden relative">
                <Image
                  src={persona.image}
                  alt={persona.title}
                  loading="lazy"
                  width={512}
                  height={512}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className={`badge ${persona.title === "Public Health Authority" ? "bg-[#10B981E5]" : "bg-[#1A56FFE5]"} border-0 absolute top-4 left-4`}
                >
                  {persona.title}
                </div>
              </div>
              <div className="p-6">
                <p className="text-[16px] text-[#94A3B8] leading-relaxed mb-4">
                  {persona.description}
                </p>
                <Link
                  href="#"
                  className="inline-flex items-center gap-1 text-sm text-[#1A56FF] font-semibold hover:gap-2 transition-all"
                >
                  {persona.link} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;
