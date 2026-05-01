import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Activity,
  Globe,
  Zap,
} from "lucide-react";
import PillSectionBadge from "../ui/PillSectionBadge";
import { ibmPlexMono } from "@/fonts/fonts";

type Trend = "up" | "down";

interface DiseaseRow {
  name: string;
  cases: string;
  trend: Trend;
  trendValue: string;
  status: "Stable" | "Alert";
  color: string; // tailwind text color class
  spark: number[];
  sparkColor: string; // hsl color string for stroke
}

const stats = [
  {
    label: "Active Alerts",
    value: "3",
    color: "text-[#EF4444]",
    icon: (
      <AlertTriangle size={19.475372314453125} className="text-[#EF4444]" />
    ),
  },
  {
    label: "Cases Today",
    value: "21,931",
    color: "text-[#1A56FF]",
    icon: <Activity size={19.475372314453125} className="text-[#1A56FF]" />,
  },
  {
    label: "States Reporting",
    value: "28 / 36",
    color: "text-[#10B981]",
    icon: <Globe size={19.475372314453125} className="text-[#10B981]" />,
  },
  {
    label: "Facilities Online",
    value: "1,189",
    color: "text-[#8B5CF6]",
    icon: <Zap size={19.475372314453125} className="text-[#8B5CF6]" />,
  },
];

const rows: DiseaseRow[] = [
  {
    name: "Malaria",
    cases: "12,840",
    trend: "up",
    trendValue: "4.2%",
    status: "Stable",
    color: "bg-warning",
    spark: [12, 14, 13, 16, 18, 17, 20, 22, 21, 24],
    sparkColor: "hsl(38 92% 55%)",
  },
  {
    name: "Cholera",
    cases: "1,247",
    trend: "down",
    trendValue: "12.4%",
    status: "Stable",
    color: "bg-primary",
    spark: [22, 20, 18, 19, 16, 14, 13, 12, 11, 10],
    sparkColor: "hsl(220 100% 60%)",
  },
  {
    name: "Lassa Fever",
    cases: "328",
    trend: "up",
    trendValue: "1.1%",
    status: "Stable",
    color: "bg-[hsl(0,84%,60%)]",
    spark: [10, 11, 10, 12, 11, 13, 12, 14, 13, 15],
    sparkColor: "hsl(0 84% 60%)",
  },
  {
    name: "Tuberculosis",
    cases: "4,562",
    trend: "up",
    trendValue: "0.4%",
    status: "Stable",
    color: "bg-success",
    spark: [16, 16, 17, 16, 17, 17, 18, 17, 18, 18],
    sparkColor: "hsl(142 71% 45%)",
  },
  {
    name: "Meningitis",
    cases: "892",
    trend: "up",
    trendValue: "8.2%",
    status: "Alert",
    color: "bg-[hsl(0,84%,60%)]",
    spark: [8, 10, 12, 13, 16, 18, 21, 24, 26, 28],
    sparkColor: "hsl(0 84% 60%)",
  },
  {
    name: "COVID-19",
    cases: "2,107",
    trend: "down",
    trendValue: "22.3%",
    status: "Stable",
    color: "bg-[hsl(142,71%,45%)]",
    spark: [24, 22, 20, 18, 16, 14, 13, 11, 10, 9],
    sparkColor: "hsl(217 100% 70%)",
  },
];

const Sparkline = ({ data, color }: { data: number[]; color: string }) => {
  const w = 120;
  const h = 32;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const step = w / (data.length - 1);
  const points = data
    .map((v, i) => `${i * step},${h - ((v - min) / range) * h}`)
    .join(" ");
  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
};

const statusBadge = (status: DiseaseRow["status"]) => {
  const map = {
    Stable: "bg-success/15 text-success border-success/30",
    Alert: "bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30",
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${map[status]}`}
    >
      {status}
    </span>
  );
};

const SurveillanceDashboard = () => {
  return (
    <section className="relative -mt-4 bg-[#080D30]">
      <div className="container mx-auto py-15 lg:py-24 max-w-304">
        <div className="surface-card p-6 md:p-8">
          {/* Top header */}
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <PillSectionBadge text="Live Dashboard" size={17.04} />
              <h3 className="mt-3 text-2xl lg:text-[48.69px] font-bold tracking-tight">
                Disease surveillance — Nigeria
              </h3>
            </div>
            <div className="flex items-center self-end text-[#94A3B8] gap-2 text-xs lg:text-[17.04px] text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Updated 4 minutes ago
            </div>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border-[0.97px] border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center justify-between text-[10px] lg:text-[14.61px] uppercase tracking-wider text-[#94A3B8]">
                  <span>{s.label}</span>
                  {s.icon}
                </div>
                <div className={`mt-2 lg:text-[29.21px] font-bold ${s.color}`}>
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* Table card */}
          <div className="mt-8 rounded-xl border border-white/10 bg-white/5 overflow-hidden">
            <div className="px-5 py-3.5 text-sm md:text-[21.91px] font-semibold">
              Notifiable Disease Tracker — Last 30 Days
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="lg:text-[14.61px] uppercase tracking-wider text-[#94A3B8]">
                    <th className="text-left font-medium px-5 py-2.5">
                      Disease
                    </th>
                    <th className="text-left font-medium px-5 py-2.5">Cases</th>
                    <th className="text-left font-medium px-5 py-2.5">
                      Trend (7d)
                    </th>
                    <th className="text-left font-medium px-5 py-2.5">
                      Sparkline
                    </th>
                    <th className="text-left font-medium px-5 py-2.5">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr
                      key={r.name}
                      className="hover:bg-white/10 transition-colors lg:text-[17.04px]"
                    >
                      <td className="px-5 py-5.5">
                        <div className="flex items-center gap-2.5">
                          <span className={`h-2 w-2 rounded-full ${r.color}`} />
                          <span className="font-medium text-foreground">
                            {r.name}
                          </span>
                        </div>
                      </td>
                      <td
                        className={`${ibmPlexMono.className} antialiased px-5 py-3.5 text-foreground/90 font-mono`}
                      >
                        {r.cases}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`${ibmPlexMono.className} antialiased inline-flex items-center gap-1 font-medium ${r.status !== "Stable" ? "text-[#EF4444]" : "text-success"}`}
                        >
                          {r.trend === "up" ? (
                            <TrendingUp className="h-3.5 w-3.5" />
                          ) : (
                            <TrendingDown className="h-3.5 w-3.5" />
                          )}
                          {r.trendValue}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <Sparkline data={r.spark} color={r.sparkColor} />
                      </td>
                      <td className="px-5 py-3.5">{statusBadge(r.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SurveillanceDashboard;
