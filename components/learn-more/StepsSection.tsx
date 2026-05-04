import { steps } from "./data";
import { StepSection } from "./StepSection";

export const StepsSection = () => (
  <section className="max-w-304 mx-auto space-y-24 pb-24">
    {steps.map((s, i) => (
      <StepSection key={s.n} step={s} index={i} />
    ))}
  </section>
);
