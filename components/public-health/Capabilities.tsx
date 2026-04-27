import {
  AlertTriangle,
  Map,
  TrendingUp,
  BarChart3,
  Users,
  Globe,
} from "lucide-react";
import PillSectionBadge from "../ui/PillSectionBadge";

const capabilities = [
  {
    icon: AlertTriangle,
    title: "Outbreak Early Warning",
    desc: "Automated threshold alerts when disease incidence crosses defined limits in any LGA. Trigger rapid response in hours, not weeks.",
  },
  {
    icon: Map,
    title: "Geographic Heatmaps",
    desc: "Real-time, interactive maps of disease burden, vaccination coverage, and health facility utilisation at state and LGA levels.",
  },
  {
    icon: TrendingUp,
    title: "Epidemiological Trends",
    desc: "Track disease trajectory over time with statistical modelling, seasonality analysis, and comparison against historical baselines.",
  },
  {
    icon: Globe,
    title: "WHO & NCDC Integration",
    desc: "Push surveillance data directly to WHO GOARN and NCDC platforms with a single click. Full IHR compliance reporting.",
  },
  {
    icon: BarChart3,
    title: "Policy Impact Analytics",
    desc: "Measure the effect of public health interventions — vaccination campaigns, bans, advisories — on population health outcomes.",
  },
  {
    icon: Users,
    title: "Demographic Segmentation",
    desc: "Disaggregate health data by age, sex, geopolitical zone, socioeconomic indicator, and more for targeted interventions.",
  },
];

export const Capabilities = () => {
  return (
    <section className="py-24 bg-[#080D30] px-4">
      <div className="max-w-304 mx-auto">
        <div className="text-center max-w-5xl mx-auto">
          <PillSectionBadge text="Capabilities" size={17.04} />
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[56.96px] font-bold tracking-tight">
            Built for public health decision-making
          </h2>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilities.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="bg-white/5 border-[0.9px] border-white/10 rounded-[17.96px] p-6 transition-all hover:border-[#1A56FF]/30 hover:-translate-y-0.5"
              >
                <div className="flex p-2 w-fit items-center justify-center rounded-[15.71px] bg-[#1A56FF26] text-[#1A56FF]">
                  <Icon size={26.93596649169922} />
                </div>
                <h3 className="mt-4 text-base lg:text-[20.2px] font-semibold">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm lg:text-[15.71px] text-[#94A3B8] leading-relaxed">
                  {c.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
