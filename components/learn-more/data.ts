import {
  Download,
  ShieldCheck,
  Users,
  Lock,
  FlaskConical,
  HeartPulse,
  Bell,
  Stethoscope,
  Globe,
  FileHeart,
  Database,
  Settings2,
} from "lucide-react";

export type StepColor = "blue" | "purple" | "green" | "orange";

export interface Step {
  n: string;
  color: StepColor;
  title: string;
  icon: typeof Download;
  image: string;
  glow: string;
  desc: string;
  bullets: string[];
  next: string | null;
  duration: string;
}

export const steps: Step[] = [
  {
    n: "01",
    color: "blue",
    title: "Download the CEHR App",
    duration: "2 min",
    icon: Download,
    image: "/PatientOnboardingPage.png",
    glow: "shadow-[0_0_120px_-20px_hsl(var(--step-blue)/0.6)]",
    desc: "Get the free CEHR Health app from the App Store (iOS) or Google Play (Android). Search for 'CEHR Health' — it's verified and completely free.",
    bullets: [
      "Available on iPhone (iOS 13+) and Android (8.0+)",
      "Also accessible via web browser at app.cehr.ng",
      "No data charges for initial setup — zero-rated on major Nigerian networks",
    ],
    next: "Next: Verify Your Identity with NIN",
  },
  {
    n: "02",
    color: "purple",
    title: "Verify Your Identity with NIN",
    duration: "5 min",
    icon: ShieldCheck,
    image: "/PatientOnboardingPage2.png",
    glow: "shadow-[0_0_120px_-20px_hsl(var(--step-purple)/0.6)]",
    desc: "Link your National Identification Number (NIN) to create your lifelong CEHR health identity. This is the step that secures your records and prevents fraud.",
    bullets: [
      "No NIN yet? You can use BVN as a temporary identifier while applying",
      "Your NIN is only used for identity verification — never stored in plain text",
      "Facial recognition (optional) adds an extra layer of biometric security",
    ],
    next: "Next: Your Records Auto-Populate",
  },
  {
    n: "03",
    color: "green",
    title: "Your Records Auto-Populate",
    duration: "Instant",
    icon: Database,
    image: "/PatientOnboardingPage3.png",
    glow: "shadow-[0_0_120px_-20px_hsl(var(--step-green)/0.6)]",
    desc: "Once verified, CEHR automatically pulls in your health records from every connected hospital, clinic, or lab you've ever visited across Nigeria.",
    bullets: [
      "Records from 200+ hospitals appear instantly — no manual entry needed",
      "If a facility isn't connected yet, you can upload documents manually (PDF, JPG)",
      "Records are organized chronologically — newest visits shown first",
    ],
    next: "Next: Manage Access & Preferences",
  },
  {
    n: "04",
    color: "orange",
    title: "Manage Access & Preferences",
    duration: "Ongoing",
    icon: Settings2,
    image: "/PatientOnboardingPage4.png",
    glow: "shadow-[0_0_120px_-20px_hsl(var(--step-orange)/0.6)]",
    desc: "You're in complete control. Decide which doctors can see what, set medication reminders, configure your emergency profile, and manage family member accounts.",
    bullets: [
      "Grant a doctor 24-hour, 7-day, or permanent access — revoke anytime",
      "Set up emergency profile so first responders can access critical info",
      "Add dependents (children, elderly parents) under your account",
    ],
    next: null,
  },
];

export const features = [
  {
    icon: Lock,
    title: "Federated Identity",
    desc: "Anonymized signing with full audit trails for every record access.",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    desc: "Never miss a medication, refill, or appointment. Cross-device alerts.",
  },
  {
    icon: FlaskConical,
    title: "Lab Results Live",
    desc: "Get lab results the moment they're released — no clinic visit needed.",
  },
  {
    icon: HeartPulse,
    title: "Emergency Card",
    desc: "Vital info, blood type, allergies — accessible offline in seconds.",
  },
  {
    icon: Stethoscope,
    title: "Doctor Notes",
    desc: "Read every note your doctor adds — full transparency, in plain language.",
  },
  {
    icon: Users,
    title: "Family Profiles",
    desc: "Manage records for children and dependent family members securely.",
  },
  {
    icon: FileHeart,
    title: "Insurance Records",
    desc: "Securely store your NHIS or HMO cards alongside your medical records.",
  },
  {
    icon: Globe,
    title: "Multi-Device",
    desc: "iOS, Android, Web. Encrypted sync across all your devices.",
  },
];

export const stepBg: Record<StepColor, string> = {
  blue: "bg-[#1A56FF]/12.5 text-[#1A56FF] border-[#1A56FF]/25 border-[0.99px]",
  purple:
    "bg-[#7C3AED]/12.5 text-[#7C3AED] border-[#7C3AED]/25 border-[0.99px]",
  green: "bg-[#059669]/12.5 text-[#059669] border-[#059669]/25 border-[0.99px]",
  orange:
    "bg-[#F59E0B]/12.5 text-[#F59E0B] border-[#F59E0B]/25 border-[0.99px]",
};
export const stepDot: Record<StepColor, string> = {
  blue: "bg-[#1A56FF]",
  purple: "bg-[#7C3AED]",
  green: "bg-[#059669]",
  orange: "bg-[#F59E0B]",
};
export const stepBtn: Record<StepColor, string> = {
  blue: "bg-step-blue hover:bg-step-blue/90",
  purple: "bg-step-purple hover:bg-step-purple/90",
  green: "bg-step-green hover:bg-step-green/90",
  orange: "bg-step-orange hover:bg-step-orange/90",
};
