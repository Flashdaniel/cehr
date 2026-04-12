import { ibmPlexMono } from "@/fonts/fonts";
import { Activity, FileCheck, QrCode, RefreshCw } from "lucide-react";

const steps = [
  {
    icon: QrCode,
    number: "01",
    position: "timeline-end",
    title: "Patient Presents ID",
    description:
      "Patient arrives at new facility, presents ID or QR code from CEHR app",
  },
  {
    icon: Activity,
    number: "02",
    title: "Real-Time Consent",
    position: "timeline-start",
    description:
      "Doctor requests access → patient approves from phone in real time",
  },
  {
    icon: FileCheck,
    number: "03",
    title: "Instant Access",
    position: "timeline-end",
    description:
      "Full verified history — allergies, past meds, diagnoses — appears instantly",
  },
  {
    icon: RefreshCw,
    number: "04",
    title: "Auto-Sync",
    position: "timeline-start",
    description:
      "New treatment recorded → syncs to central platform → patient sees update in app",
  },
];

const ProcessSection = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-[900px] mx-auto mb-14">
          <h2 className="text-3xl lg:text-[48px] font-bold text-[#0D1140]">
            From hospital visit to lifelong record — in seconds.
          </h2>
        </div>
        <ul className="timeline timeline-vertical">
          {steps.map((step) => (
            <li key={step.title}>
              <hr className="bg-[#1A56FF]" />
              <div
                className={`${step.position} relative p-8 flex flex-col gap-3 border-0 max-w-108 bg-[#F4F6FB] timeline-box`}
              >
                <div className="bg-[#1A56FF] rounded-[14px] w-fit p-3">
                  <step.icon className="h-5 w-5" />
                </div>
                <span
                  className={`${ibmPlexMono.className} antialiased text-[#1A56FF]/10 absolute lg:text-[70px] font-bold right-5 top-5`}
                >
                  {step.number}
                </span>
                <div>
                  <h3 className="text-[#0D1140] lg:leading-8 lg:text-[24px] font-bold">
                    {step.title}
                  </h3>
                  <p className="text-[#94A3B8] lg:text-[16px] lg:leading-6.5">
                    {step.description}
                  </p>
                </div>
              </div>
              <div className="timeline-middle">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="text-[#1A56FF] h-5 w-5"
                >
                  <path
                    fillRule="nonzero"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <hr className="bg-[#1A56FF]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ProcessSection;
