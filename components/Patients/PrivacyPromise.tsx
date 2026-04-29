import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import PillSectionBadge from "../ui/PillSectionBadge";

const promises = [
  "You own your health data — CEHR does not sell it",
  "Full audit log of every access event",
  "Revoke any provider's access instantly",
  "Request data deletion at any time",
  "End-to-end encryption for all sharing",
  "NDPR & GDPR aligned data practices",
];

const PrivacyPromise = () => (
  <section className="py-24 bg-[#080D30] px-4">
    <div className="max-w-304 mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <div className="relative rounded-3xl overflow-hidden">
        <Image
          src="/doctor-phone.jpg"
          alt="Doctor using CEHR"
          width={534}
          height={397.3487548828125}
          loading="lazy"
          className="rounded-3xl"
        />
      </div>
      <div>
        <PillSectionBadge text="Your Privacy, Our Promise" size={18.66} />
        <h2 className="text-4xl mt-6 md:text-5xl lg:text-[49.67px] font-bold tracking-tight mb-6">
          You are always in control
        </h2>
        <p className="text-[#94A3B8] lg:text-[19.87px] mb-8 leading-relaxed">
          CEHR was built with privacy by design. Your data is never sold, never
          shared without consent, and always governed by Nigerian data
          protection law.
        </p>
        <ul className="space-y-3">
          {promises.map((p) => (
            <li
              key={p}
              className="flex items-start gap-3 text-sm lg:text-[17.38px] text-[#CBD5E1]"
            >
              <CheckCircle2
                size={20.69524574279785}
                className="text-[#1A56FF] shrink-0 mt-0.5"
              />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default PrivacyPromise;
