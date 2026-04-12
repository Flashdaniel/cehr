import { CheckCircle, Clock, Circle } from "lucide-react";

const phases = [
  {
    icon: CheckCircle,
    phase: "Phase 1",
    title: "Pilot",
    items: [
      "One state",
      "Teaching hospital",
      "Lab integration",
      "Pharmacy connection",
    ],
    goal: "Prove value, test infrastructure",
    active: true,
  },
  {
    icon: Clock,
    phase: "Phase 2",
    title: "Expansion",
    items: [
      "Multi-state rollout",
      "Patient app launch",
      "Public health dashboards",
      "Mobile clinics integration",
    ],
    goal: "Scale across regions",
    active: false,
  },
  {
    icon: Circle,
    phase: "Phase 3",
    title: "National",
    items: [
      "NIN integration",
      "Health insurance linkage",
      "Emergency services access",
      "Full national coverage",
    ],
    goal: "Complete digital health infrastructure",
    active: false,
  },
];

const RoadmapSection = () => {
  return (
    <section className="bg-[#141b42] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Our Journey
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
            Building Nigeria&apos;s Digital Health Future
          </h2>
        </div>

        {/* Timeline */}
        <div className="mt-16">
          {/* Icons + line row */}
          <div className="relative hidden md:block">
            {/* Horizontal line */}
            {phases.map((phase) => {
              if (phase.active) {
                return (
                  <div
                    key={phase.title}
                    className={`absolute ${phase.active && phase.phase == "Phase 2" ? "left-[30.66%] right-[30.66%]" : phase.active && phase.phase == "Phase 3" ? "left-[66%] right-0" : "left-0 right-[66%]"} top-15 h-0.5 bg-[#1A56FF]`}
                  />
                );
              }
              return null;
            })}
            <div className="grid grid-cols-3">
              {phases.map((phase) => (
                <div key={phase.phase} className="flex flex-col items-center">
                  <div
                    className={`relative z-10 flex size-14 items-center justify-center rounded-full ${
                      phase.active
                        ? "bg-[#1A56FF] text-white"
                        : "border-2 border-white/30 bg-[#141b42] text-white/60"
                    }`}
                  >
                    <phase.icon className="size-6" />
                  </div>
                  <span
                    className={`mt-3 rounded-full px-4 py-1 text-xs font-semibold ${
                      phase.active
                        ? "bg-[#1A56FF] text-white"
                        : "bg-white/10 text-white"
                    }`}
                  >
                    {phase.phase}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Cards */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {phases.map((phase) => (
              <div
                key={phase.title}
                className={`rounded-2xl border p-6 ${
                  phase.active
                    ? "border-[#1A56FF] bg-white/10"
                    : "border-white/10 bg-white/5"
                }`}
              >
                {/* Mobile phase label */}
                <div className="mb-4 flex items-center gap-3 md:hidden">
                  <div
                    className={`flex size-10 items-center justify-center rounded-full ${
                      phase.active
                        ? "bg-primary text-primary-foreground"
                        : "border border-[hsl(var(--line-dark))] text-primary-foreground/40"
                    }`}
                  >
                    <phase.icon className="size-4" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                      phase.active
                        ? "bg-primary text-primary-foreground"
                        : "border border-[hsl(var(--line-dark))] text-primary-foreground/60"
                    }`}
                  >
                    {phase.phase}
                  </span>
                </div>

                <h3 className="text-center text-lg font-bold text-primary-foreground md:text-xl">
                  {phase.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-white/80"
                    >
                      <span
                        className={`size-1.5 shrink-0 rounded-full ${phase.active ? "bg-[#1A56FF]" : "bg-white/80"}`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                    Goal
                  </p>
                  <p className="mt-1 text-sm text-white/90">{phase.goal}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
