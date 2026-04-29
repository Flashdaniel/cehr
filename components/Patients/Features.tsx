import { FileText, Bell, Lock, Heart, UserCheck, Eye } from "lucide-react";
import PillSectionBadge from "../ui/PillSectionBadge";

const features = [
  {
    icon: FileText,
    title: "Your Complete Medical History",
    desc: "Every diagnosis, prescription, lab result, and visit — from any CEHR-connected facility — in one place.",
  },
  {
    icon: Bell,
    title: "Medication Reminders",
    desc: "Never miss a dose. Set smart reminders for every prescription and track your adherence over time.",
  },
  {
    icon: Lock,
    title: "You Control Who Sees What",
    desc: "Grant or revoke access to any provider with a tap. See exactly who viewed your records and when.",
  },
  {
    icon: Heart,
    title: "Emergency Profile",
    desc: "A shareable emergency card with your blood type, allergies, and critical conditions — accessible offline.",
  },
  {
    icon: Eye,
    title: "Wellness Insights",
    desc: "Track trends in your health data over time: blood pressure, weight, blood glucose, and more.",
  },
  {
    icon: UserCheck,
    title: "Family Profiles",
    desc: "Manage health records for children and elderly dependants from your single account.",
  },
];

const Features = () => (
  <section className="py-24 bg-[#080D30] px-4">
    <div className="max-w-304 mx-auto">
      <div className="text-center mb-14">
        <PillSectionBadge text="App Features" size={18.66} />
        <h2 className="text-4xl mt-5 md:text-5xl lg:text-[60px] font-bold tracking-tight">
          Everything you need to manage your health
        </h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f) => (
          <div
            key={f.title}
            className="border-[0.95px] border-white/10 bg-white/5 rounded-2xl p-6 hover:border-[#1A56FF]/40 transition-colors"
          >
            <div className="w-fit rounded-[16.64px] p-[14.26px] bg-[#1A56FF]/15 flex items-center justify-center mb-4">
              <f.icon size={28.520008087158203} className="text-[#1A56FF]" />
            </div>
            <h3 className="font-semibold lg:text-[21.39px] mb-2">{f.title}</h3>
            <p className="text-sm text-[#94A3B8] lg:text-[16.64px] leading-relaxed">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
