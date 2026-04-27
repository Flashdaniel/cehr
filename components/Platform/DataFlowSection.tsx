import { Layers, Zap, Database, Globe, Lock } from "lucide-react";
import PillSectionBadge from "../ui/PillSectionBadge";

const steps = [
  {
    icon: Layers,
    label: "Point of Care",
    sub: "Hospital / Clinic / Lab",
    ringColor: "border-primary",
    iconColor: "text-primary",
    bgGlow: "bg-primary/20",
  },
  {
    icon: Zap,
    label: "FHIR API Gateway",
    sub: "Real-time exchange",
    ringColor: "border-purple-500",
    iconColor: "text-purple-400",
    bgGlow: "bg-purple-500/20",
  },
  {
    icon: Database,
    label: "CEHR Core HIE",
    sub: "Central repository",
    ringColor: "border-primary",
    iconColor: "text-primary",
    bgGlow: "bg-primary/20",
  },
  {
    icon: Globe,
    label: "NDHIS Analytics",
    sub: "Public health layer",
    ringColor: "border-emerald-500",
    iconColor: "text-emerald-400",
    bgGlow: "bg-emerald-500/20",
  },
  {
    icon: Lock,
    label: "Patient Portal",
    sub: "Consent & access",
    ringColor: "border-amber-500",
    iconColor: "text-amber-400",
    bgGlow: "bg-amber-500/20",
  },
];

const Arrow = () => (
  <svg
    width="48"
    height="12"
    viewBox="0 0 48 12"
    fill="none"
    className="shrink-0 hidden md:block"
  >
    <line
      x1="0"
      y1="6"
      x2="38"
      y2="6"
      stroke="hsl(228 30% 30%)"
      strokeWidth="1.2"
    />
    <path
      d="M36 2.5L42 6L36 9.5"
      stroke="hsl(228 30% 30%)"
      strokeWidth="1.2"
      fill="none"
    />
  </svg>
);

const DataFlowSection = () => {
  return (
    <section className="py-24 md:py-32 bg-[#080D30]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <PillSectionBadge text="Architecture" size={15.68} />
          <h2 className="text-3xl mt-5 md:text-4xl lg:text-[52.24px] font-bold text-foreground">
            How data flows through CEHR
          </h2>
        </div>

        {/* Flow row */}
        <div className="grid relative grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-center gap-4 lg:gap-14">
          {steps.map((step, i) => (
            <div key={step.label} className="w-full">
              <div className="col-span-1 aspect-square rounded-2xl border border-white/10 flex flex-col items-center justify-center gap-4 px-3 bg-white/5">
                <div
                  className={`w-12 h-12 md:w-14 md:h-14 rounded-full ${step.bgGlow} ${step.ringColor} border-2 flex items-center justify-center`}
                >
                  <step.icon
                    size={26.872827529907227}
                    className={step.iconColor}
                  />
                </div>
                <div className="text-center">
                  <div className="text-foreground font-semibold text-xs md:text-[15px] lg:text-[15.68px] leading-tight">
                    {step.label}
                  </div>
                  <div className="text-[#94A3B8] text-[10px] md:text-xs lg:text-[13.44px] mt-1">
                    {step.sub}
                  </div>
                </div>
              </div>

              {i < steps.length - 1 && (
                <div
                  key={`arrow-${i}`}
                  className="hidden lg:flex relative -top-23.75 lg:-mr-[130%] items-center justify-center"
                >
                  <Arrow />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DataFlowSection;
