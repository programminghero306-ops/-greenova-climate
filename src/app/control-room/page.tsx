import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Control Room",
  description:
    "Demo control room dashboard showing simulated climate project metrics, site status, and impact trends for Greenova.",
};

const kpis = [
  { label: "Solar generation (today)", value: "18.4 MWh", change: "+6.2% vs yesterday", tone: "text-emerald-300" },
  { label: "CO2e avoided (month)", value: "1,240 tCO2e", change: "Demo estimate", tone: "text-teal-300" },
  { label: "Clean cookstoves active", value: "3,480", change: "Across 12 districts", tone: "text-amber-300" },
  { label: "Water saved (AWD)", value: "42,500 m³", change: "Current season demo", tone: "text-cyan-300" },
] as const;

const weeklyGeneration = [
  { day: "Mon", value: 52 },
  { day: "Tue", value: 64 },
  { day: "Wed", value: 58 },
  { day: "Thu", value: 71 },
  { day: "Fri", value: 76 },
  { day: "Sat", value: 69 },
  { day: "Sun", value: 74 },
] as const;

const impactMix = [
  { label: "Solar Energy", value: 38, color: "bg-emerald-400" },
  { label: "Clean Cooking", value: 22, color: "bg-amber-400" },
  { label: "Climate-Smart Agriculture", value: 16, color: "bg-lime-400" },
  { label: "Waste & Biogas", value: 14, color: "bg-cyan-400" },
  { label: "Afforestation", value: 10, color: "bg-teal-400" },
] as const;

const sites = [
  { name: "Rangpur Solar Pilot", type: "Solar", region: "Rangpur", status: "Online", metric: "2.1 MW", updated: "2 min ago" },
  { name: "Khulna Cookstove Cluster", type: "Bondhu Chula", region: "Khulna", status: "Online", metric: "860 households", updated: "5 min ago" },
  { name: "Rajshahi AWD Block A", type: "Agriculture", region: "Rajshahi", status: "Monitoring", metric: "1,250 farmers", updated: "12 min ago" },
  { name: "Sylhet Waste Recovery Hub", type: "Waste", region: "Sylhet", status: "Online", metric: "18 tons/day", updated: "8 min ago" },
  { name: "Cox's Bazar Green Belt", type: "Afforestation", region: "Chattogram", status: "Field update", metric: "24,000 saplings", updated: "1 hr ago" },
  { name: "Gazipur Biogas Unit", type: "Biogas", region: "Dhaka", status: "Maintenance", metric: "320 m³/day", updated: "35 min ago" },
] as const;

const alerts = [
  { level: "Info", message: "Weekly MRV report package is ready for review (demo).", time: "09:20" },
  { level: "Notice", message: "Gazipur Biogas Unit scheduled maintenance window active.", time: "08:45" },
  { level: "Success", message: "Rangpur Solar Pilot reached daily generation target.", time: "07:50" },
] as const;

function statusStyles(status: string) {
  switch (status) {
    case "Online":
      return "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30";
    case "Monitoring":
      return "bg-cyan-400/15 text-cyan-300 ring-cyan-400/30";
    case "Field update":
      return "bg-amber-400/15 text-amber-300 ring-amber-400/30";
    case "Maintenance":
      return "bg-rose-400/15 text-rose-300 ring-rose-400/30";
    default:
      return "bg-slate-400/15 text-slate-300 ring-slate-400/30";
  }
}

export default function ControlRoomPage() {
  const maxGeneration = Math.max(...weeklyGeneration.map((d) => d.value));
  const chartHeight = 160;
  const chartWidth = 560;
  const paddingX = 30;
  const paddingY = 20;
  const innerW = chartWidth - paddingX * 2;
  const innerH = chartHeight - paddingY * 2;
  const points = weeklyGeneration.map((d, i) => {
    const x = paddingX + (i * innerW) / (weeklyGeneration.length - 1);
    const y = paddingY + innerH - (d.value / maxGeneration) * innerH;
    return { ...d, x, y };
  });
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(paddingY + innerH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(paddingY + innerH).toFixed(1)} Z`;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="border-b border-slate-800 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.16),_transparent_30%),linear-gradient(to_bottom,_#020617,_#020617)]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Greenova Control Room</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Live-style climate operations dashboard</h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
                A simulated operations view for Greenova&apos;s climate portfolio. All figures, sites, and
                statuses shown below are <span className="font-semibold text-emerald-200">demo data for presentation only</span> (no real IoT feeds).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center rounded-full bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-200 ring-1 ring-amber-400/30">
                Demo mode
              </span>
              <span className="inline-flex items-center rounded-full bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-200 ring-1 ring-emerald-400/30">
                No live sensors
              </span>
            </div>
          </div>

          <dl className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                <dt className="text-sm text-slate-400">{kpi.label}</dt>
                <dd className={`mt-3 text-3xl font-semibold tracking-tight ${kpi.tone}`}>{kpi.value}</dd>
                <p className="mt-2 text-xs text-slate-400">{kpi.change}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-8 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Weekly solar generation (demo)</h2>
              <p className="mt-1 text-sm text-slate-400">Simulated 7-day output trend (MWh).</p>
            </div>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">SVG chart / no paid library</span>
          </div>

          <div className="mt-6 overflow-x-auto">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="min-w-[560px] w-full" role="img" aria-label="Line chart showing demo weekly solar generation rising through the week">
              <defs>
                <linearGradient id="genFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 1, 2, 3, 4].map((i) => {
                const y = paddingY + (i * innerH) / 4;
                return <line key={i} x1={paddingX} y1={y} x2={chartWidth - paddingX} y2={y} stroke="#1e293b" strokeWidth="1" />;
              })}
              <path d={areaPath} fill="url(#genFill)" />
              <path d={linePath} fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              {points.map((p) => (
                <g key={p.day}>
                  <circle cx={p.x} cy={p.y} r="4" fill="#34d399" />
                  <text x={p.x} y={chartHeight - 2} textAnchor="middle" fontSize="11" fill="#94a3b8">{p.day}</text>
                  <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize="10" fill="#cbd5e1">{p.value}</text>
                </g>
              ))}
            </svg>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-950/50 p-4 ring-1 ring-slate-800">
              <p className="text-xs text-slate-400">Peak day (demo)</p>
              <p className="mt-1 text-lg font-semibold text-white">Friday · 76 MWh</p>
            </div>
            <div className="rounded-2xl bg-slate-950/50 p-4 ring-1 ring-slate-800">
              <p className="text-xs text-slate-400">7-day total (demo)</p>
              <p className="mt-1 text-lg font-semibold text-white">464 MWh</p>
            </div>
            <div className="rounded-2xl bg-slate-950/50 p-4 ring-1 ring-slate-800">
              <p className="text-xs text-slate-400">System availability</p>
              <p className="mt-1 text-lg font-semibold text-emerald-300">98.2%</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-semibold text-white">Impact mix (demo)</h2>
          <p className="mt-1 text-sm text-slate-400">Share of tracked portfolio activity by solution area.</p>
          <div className="mt-6 space-y-4">
            {impactMix.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                  <span className="text-slate-300">{item.label}</span>
                  <span className="font-medium text-slate-200">{item.value}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-800">
                  <div className={`h-2.5 rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
            <p className="text-sm font-medium text-white">Data note</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Values are static demo placeholders to illustrate the future MRV dashboard. No real-time
              device data is connected.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-8 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Project sites status (demo)</h2>
              <p className="mt-1 text-sm text-slate-400">Sample portfolio locations and operational states.</p>
            </div>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th scope="col" className="py-3 pr-4 font-medium">Site</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Type</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Region</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Status</th>
                  <th scope="col" className="py-3 font-medium">Key metric</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {sites.map((site) => (
                  <tr key={site.name}>
                    <td className="py-4 pr-4">
                      <p className="font-medium text-slate-100">{site.name}</p>
                      <p className="mt-1 text-xs text-slate-500">Updated {site.updated}</p>
                    </td>
                    <td className="py-4 pr-4 text-slate-300">{site.type}</td>
                    <td className="py-4 pr-4 text-slate-300">{site.region}</td>
                    <td className="py-4 pr-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles(site.status)}`}>
                        {site.status}
                      </span>
                    </td>
                    <td className="py-4 text-slate-300">{site.metric}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="text-xl font-semibold text-white">Map view (planned)</h2>
            <p className="mt-1 text-sm text-slate-400">Placeholder for a free OpenStreetMap/Leaflet project map.</p>
            <div className="mt-5 rounded-2xl border border-slate-800 bg-[linear-gradient(180deg,_#0f172a,_#052e2b)] p-5">
              <div className="relative h-56 overflow-hidden rounded-xl border border-emerald-900/50 bg-slate-950/40">
                <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] [background-size:32px_32px]" />
                <div className="absolute left-[18%] top-[28%] h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(52,211,153,0.15)]" />
                <div className="absolute left-[35%] top-[45%] h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_0_6px_rgba(251,191,36,0.15)]" />
                <div className="absolute left-[56%] top-[35%] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_0_6px_rgba(34,211,238,0.15)]" />
                <div className="absolute left-[68%] top-[58%] h-3 w-3 rounded-full bg-lime-400 shadow-[0_0_0_6px_rgba(163,230,53,0.15)]" />
                <div className="absolute left-[48%] top-[62%] h-3 w-3 rounded-full bg-rose-400 shadow-[0_0_0_6px_rgba(251,113,133,0.15)]" />
                <div className="absolute bottom-4 left-4 rounded-lg bg-slate-950/80 px-3 py-2 text-xs text-slate-300 ring-1 ring-slate-700">
                  Demo markers only · Bangladesh coverage preview
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-emerald-200 ring-1 ring-emerald-400/20">Solar</span>
                <span className="rounded-full bg-amber-400/10 px-3 py-1 text-amber-200 ring-1 ring-amber-400/20">Clean Cooking</span>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-cyan-200 ring-1 ring-cyan-400/20">Waste</span>
                <span className="rounded-full bg-lime-400/10 px-3 py-1 text-lime-200 ring-1 ring-lime-400/20">Agriculture</span>
                <span className="rounded-full bg-rose-400/10 px-3 py-1 text-rose-200 ring-1 ring-rose-400/20">Maintenance</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="text-xl font-semibold text-white">Activity & alerts (demo)</h2>
            <ul className="mt-5 space-y-4">
              {alerts.map((alert) => (
                <li key={alert.message} className="flex gap-4 border-b border-slate-800 pb-4 last:border-b-0 last:pb-0">
                  <span className="mt-0.5 w-14 flex-none text-xs font-medium text-slate-500">{alert.time}</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">{alert.level}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">{alert.message}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-3xl border border-amber-400/20 bg-amber-400/5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl text-sm leading-6 text-amber-100/90">
            <span className="font-semibold text-amber-200">Demo disclaimer:</span> This Control Room uses static sample data for design and planning purposes only. It does not display real IoT telemetry, live sensor readings, or verified operational data.
          </p>
          <div className="flex gap-3">
            <Link href="/technology" className="inline-flex items-center justify-center rounded-full border border-slate-600 px-5 py-2.5 text-sm font-semibold text-white hover:border-emerald-300">
              Technology
            </Link>
            <Link href="/investment-center" className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-300">
              Investment Center
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
