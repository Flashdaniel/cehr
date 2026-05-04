import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Step, stepBg, stepBtn, stepDot } from "./data";
import { ibmPlexMono } from "@/fonts/fonts";
import Image from "next/image";

interface StepSectionProps {
  step: Step;
  index: number;
}

export const StepSection = ({ step, index }: StepSectionProps) => {
  const Icon = step.icon;
  const reverse = index % 2 === 1;
  return (
    <div
      className={`grid items-center gap-12 lg:grid-cols-2 ${reverse ? "lg:[&>div:first-child]:order-2" : ""}`}
    >
      <div>
        <p className="flex gap-3">
          <span
            className={`${ibmPlexMono.className} antialiased mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs lg:text-[17.3px] font-bold ${stepDot[step.color]}`}
          >
            Step {step.n}
          </span>
          <span className="lg:text-[17.3px] text-[#94A3B8]">
            <Image
              src="/icons/clock2.png"
              alt="Clock"
              width={25}
              height={32}
              className="inline-block"
            />{" "}
            {step.duration}
          </span>
        </p>
        <div className="mb-4 flex gap-3 max-w-130">
          <div
            className={`flex w-fit p-3 self-start items-center justify-center rounded-xl ${stepBg[step.color]}`}
          >
            <Icon size={34.59629440307617} />
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-[49.42px]">
            {step.title}
          </h2>
        </div>
        <p className="mb-6 text-muted-foreground lg:text-[22.24px] text-[#94A3B8]">
          {step.desc}
        </p>
        <ul className="mb-8 space-y-3">
          {step.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-sm">
              <CheckCircle2
                size={24.711639404296875}
                className={`mt-0.5 ${stepBg[step.color].split(" ")[1]}`}
              />
              <span className="text-[#CBD5E1] lg:text-[17.3px]">{b}</span>
            </li>
          ))}
        </ul>
        {step.next && (
          <button
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-white ${stepBtn[step.color]}`}
          >
            {step.next} <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
      <div className={`flex justify-center ${step.glow} rounded-[3rem]`}>
        <img
          src={step.image}
          alt={step.title}
          className="max-h-[560px] w-auto"
        />
      </div>
    </div>
  );
};
