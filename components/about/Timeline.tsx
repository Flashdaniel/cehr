import PillSectionBadge from "../ui/PillSectionBadge";

const milestones = [
  {
    year: "2020",
    title: "CEHR Initiative Founded",
    body: "Federal Executive Council approves the national digital health strategy. CEHR mandate established under FMOH.",
  },
  {
    year: "2021",
    title: "Architecture & Standards",
    body: "HL7 FHIR R4 adopted as the data exchange standard. NIN integration agreement signed with NIMC.",
  },
  {
    year: "2022",
    title: "Pilot Launch",
    body: "12 tertiary hospitals in Lagos, Abuja, and Kano onboarded. 50,000 patient records enrolled in Phase 1 pilot.",
  },
  {
    year: "2023",
    title: "National Rollout Begins",
    body: "200+ facilities connected. 1 million patient records secured. Public health dashboard launched.",
  },
  {
    year: "2024",
    title: "Patient App Launch",
    body: "CEHR Health app released on iOS and Android. 250,000 downloads in first 90 days.",
  },
  {
    year: "2025–26",
    title: "Phase 2: All 36 States",
    body: "Expanding to all state capitals. Universal coverage target: 50 million Nigerians enrolled by 2027.",
  },
];

const Timeline = () => (
  <section id="platform" className="bg-white py-24">
    <div className="mx-auto max-w-304 px-4">
      <div className="mx-auto mb-16 max-w-xl text-center">
        <PillSectionBadge text="Our Journey" size={14.15} />
        <h2 className="mt-4 font-display text-3xl font-bold text-[#333D4B] lg:text-[48.51px]">
          From mandate to national infrastructure
        </h2>
      </div>

      <ol className="relative mx-auto max-w-[840.763671875px]">
        <span
          className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-[#314158] md:block"
          aria-hidden
        />
        {milestones.map((m, i) => {
          const left = i % 2 === 0;
          return (
            <li
              key={m.year}
              className="relative mb-10 md:grid md:grid-cols-2 md:gap-10"
            >
              <span className="absolute left-1/2 top-6 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-[#1A56FF] ring-4 ring-[#1A56FF] md:block" />
              <div
                className={
                  left ? "md:pr-10 md:text-right" : "md:col-start-2 md:pl-12"
                }
              >
                <div className="rounded-2xl border-[0.81px] border-white/10 bg-[#94A3B817] p-5 shadow-sm">
                  <div className="text-xs lg:text-[16.17px] font-bold uppercase tracking-wider text-[#1A56FF]">
                    {m.year}
                  </div>
                  <h3 className="mt-1 font-display text-lg lg:text-[16.17px] font-semibold text-[#0D1140]">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm lg:text-[14.15px] text-[#334155]">
                    {m.body}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default Timeline;
