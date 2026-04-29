"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import PillSectionBadge from "../ui/PillSectionBadge";

const faqs = [
  {
    q: "Is my health data safe on CEHR?",
    a: "Yes. All records are encrypted in transit and at rest. We follow NDPR and GDPR aligned practices, and you control every access event with a full audit log.",
  },
  {
    q: "What if I don't have a NIN?",
    a: "You can still create an account and begin building your record. Linking your NIN later unlocks full identity verification and lifelong portability.",
  },
  {
    q: "Can doctors access my records without my permission?",
    a: "Never. Every provider must request access, and you can grant, time-limit, or revoke it instantly from the app.",
  },
  {
    q: "What if a hospital I visited isn't on CEHR yet?",
    a: "You can still upload records manually, and we're onboarding new facilities every week across Nigeria.",
  },
  {
    q: "Is CEHR free for patients?",
    a: "Yes — completely free, forever. CEHR is funded as national digital health infrastructure for every Nigerian.",
  },
  {
    q: "Can I share records with a doctor abroad?",
    a: "Yes. You can generate a secure, time-limited share link for any provider, anywhere in the world.",
  },
];

const FaqItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white/5 border-[1.07px] border-white/10 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <span className="font-medium lg:text-[18.66px]">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-[#94A3B8] text-sm lg:text-[17.38px] leading-relaxed">
          {a}
        </div>
      )}
    </div>
  );
};

const Faq = () => (
  <section className="py-24 bg-[#0D1140] px-4">
    <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
    <div className="mx-auto max-w-304">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-14">
          <PillSectionBadge text="FAQs" size={18.66} />
          <h2 className="text-4xl mt-5 md:text-5xl lg:text-[60px] font-bold tracking-tight">
            Common questions
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <FaqItem key={f.q} {...f} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Faq;
