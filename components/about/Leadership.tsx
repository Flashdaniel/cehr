import PillSectionBadge from "../ui/PillSectionBadge";

const team = [
  {
    initials: "GJ",
    name: "Grace Joan",
    role: "Director General, CEHR",
    bio: "Former WHO Regional Advisor; 20+ years in digital health across Africa.",
    color: "bg-[#1A56FF]",
  },
  {
    initials: "DA",
    name: "David Adeyemi",
    role: "Chief Technology Officer",
    bio: "Previously VP Engineering at Andela. Led digital infrastructure projects across 8 African nations.",
    color: "bg-[#7C3AED]",
  },
  {
    initials: "SO",
    name: "Dr. Seyi Ogba",
    role: "Chief Medical Officer",
    bio: "Epidemiologist. Formerly NCDC Director of Disease Surveillance, specialist in outbreak response.",
    color: "bg-[#059669]",
  },
  {
    initials: "AS",
    name: "Amina Suleiman",
    role: "Head of Policy & Governance",
    bio: "Health law expert. Advisor to the National Health Data Governance Committee.",
    color: "bg-[#F59E0B]",
  },
  {
    initials: "CN",
    name: "Chukwudi Nnoso",
    role: "VP Partnerships",
    bio: "Previously at KPMG Advisory. Oversees relationships with FMOH, state ministries, and international partners.",
    color: "bg-[#EF4444]",
  },
  {
    initials: "TO",
    name: "Titilayo Ogun",
    role: "VP Engineering",
    bio: "Human-centered design leader. 10 years building health technology products for low-resource settings.",
    color: "bg-[#06B6D4]",
  },
];

const Leadership = () => (
  <section className="bg-[#0D1140] pb-24 px-4 pt-20 md:pt-28">
    <div className="max-w-304 mx-auto">
      <div className="mx-auto mb-12 max-w-5xl text-center">
        <PillSectionBadge text="Leadership" size={14.15} />
        <h2 className="mt-4 font-display text-3xl font-bold text-brand-foreground md:text-[40px] lg:text-[48.51px]">
          The team building Nigeria&#39;s health future
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {team.map((m) => (
          <article
            key={m.name}
            className="bg-white/5 border-white/10 border-[0.81px] rounded-[16.17px] p-6"
          >
            <div
              className={`grid w-fit place-items-center rounded-xl text-[13px] lg:text-[20.21px] font-extrabold p-4 text-white ${m.color}`}
            >
              {m.initials}
            </div>
            <h3 className="mt-4 font-display text-[15px] lg:text-[16.17px] font-bold text-brand-foreground">
              {m.name}
            </h3>
            <p className="text-[11px] lg:text-[14.15px] font-medium uppercase tracking-widest text-[#1A56FF]">
              {m.role}
            </p>
            <p className="mt-3 text-[13px] lg:text-[14.15px] leading-relaxed text-[#94A3B8]">
              {m.bio}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Leadership;
