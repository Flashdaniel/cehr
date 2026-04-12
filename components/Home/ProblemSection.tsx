import { AlertTriangle, CircleX, FileX } from "lucide-react";

const problems = [
  {
    icon: FileX,
    title: "Fragmented History",
    description:
      "A patient who visited 4 hospitals has 4 disconnected files — none of which travel with them.",
  },
  {
    icon: AlertTriangle,
    title: "Delayed Outbreak Response",
    description:
      "Public health agencies detect outbreaks weeks late because data sits in isolated facilities.",
  },
  {
    icon: CircleX,
    title: "Wrong Drug Administration",
    description:
      "Patients receive medications they're allergic to because providers have no access to prior records.",
  },
];

const ProblemSection = () => {
  return (
    <section id="problem" className="py-20 lg:py-28 bg-[#F4F6FB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-5xl mx-auto mb-14">
          <h2 className="text-3xl lg:text-[48px] font-bold text-[#0D1140]">
            Lives lost to information that existed — but wasn&#39;t there.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((item, i) => (
            <div
              key={item.title}
              className={`p-6 rounded-xl border border-border border-t-5 ${item.title !== "Fragmented History" ? "border-t-[#EF4444]" : "border-t-[#F59E0B]"} bg-white hover:shadow-lg transition-shadow`}
            >
              <div
                className={`w-12 h-12 rounded-lg ${item.title !== "Fragmented History" ? "bg-[#EF4444]/40" : "bg-[#F59E0B]/40"} flex items-center justify-center mb-4`}
              >
                <item.icon
                  className={`w-6 h-6 ${item.title !== "Fragmented History" ? "text-[#EF4444]" : "text-[#F59E0B]"} `}
                />
              </div>
              <h3 className="font-bold text-[#0D1140] text-[20px] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#94A3B8] lg:max-w-70 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-[#0D1140] font-semibold text-2xl">
          CEHR was built to end this.
        </p>
      </div>
    </section>
  );
};

export default ProblemSection;
