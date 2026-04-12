const stats = [
  { value: "200+", label: "Connected Facilities" },
  { value: "1M+", label: "Patient Records Secured" },
  { value: "36", label: "States (Target Coverage)" },
  { value: "3", label: "User Types Served" },
];

const StatsBar = () => {
  return (
    <section className="bg-[#0D1140] py-28 relative overflow-hidden">
      {/* Gradient light background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl lg:text-[64px] font-bold text-white">
                {stat.value}
              </p>
              <p className="text-xs lg:text-[14px] text-[#94A3B8] mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <blockquote className="text-center italic lg:text-[24px] text-white text-xs mt-8 max-w-2xl mx-auto">
          &#34;No Nigerian should die because their medical history was
          unavailable.&#34;
          <p className="text-[14px] not-italic text-[#94A3B8] m-0 mt-4">
            — CEHR Mission Statement
          </p>
        </blockquote>
      </div>
    </section>
  );
};

export default StatsBar;
