import PillSectionBadge from "../ui/PillSectionBadge";

const steps = [
  {
    n: "1",
    title: "Download the App",
    desc: "Available on iOS and Android. Search for 'CEHR Health' in your app store.",
  },
  {
    n: "2",
    title: "Verify with NIN",
    desc: "Link your National Identification Number to create your lifelong health identity.",
  },
  {
    n: "3",
    title: "Your Records Appear",
    desc: "Records from any CEHR-connected facility you've visited will auto-populate.",
  },
  {
    n: "4",
    title: "Take Control",
    desc: "Manage consent, view history, share with doctors, and set up alerts.",
  },
];

const GettingStarted = () => (
  <section className="py-24 bg-[#0D1140] px-4">
    <div className="max-w-304 mx-auto">
      <div className=" max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <PillSectionBadge text="Getting Started" size={18.66} />
          <h2 className="text-4xl mt-5 md:text-5xl lg:text-[60px] font-bold tracking-tight">
            Up and running in minutes
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {steps.map((s) => (
            <div
              key={s.n}
              className="bg-white/5 border-[1.07px] border-white/10 rounded-2xl p-6"
            >
              <div className="text-4xl lg:text-[37.32px] font-bold text-[#1A56FF] mb-3">
                {s.n}
              </div>
              <h3 className="font-semibold lg:text-[23.99px] mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-[#94A3B8] lg:text-[18.66px] leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default GettingStarted;
