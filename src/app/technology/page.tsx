import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Explore Greenova's digital MRV, IoT telemetry, and monitoring approach for transparent climate impact tracking.",
};

const capabilities = [
  {
    title: "Digital MRV Platform",
    description:
      "A monitoring, reporting, and verification foundation that turns field activity into clear, auditable impact records.",
    points: ["Project activity logs", "Impact evidence trails", "Transparent reporting"],
  },
  {
    title: "IoT & Field Telemetry",
    description:
      "Sensor-ready data flows for energy, operations, and environmental indicators to support timely decisions.",
    points: ["Device and site status", "Performance signals", "Operational alerts"],
  },
  {
    title: "Geospatial Project View",
    description:
      "Map-based visibility for project locations and coverage areas to support planning and stakeholder communication.",
    points: ["Location mapping", "Portfolio overview", "Community reach context"],
  },
  {
    title: "Impact Analytics",
    description:
      "Dashboards and summaries that translate raw project data into practical insights for teams and partners.",
    points: ["KPI tracking", "Trend visibility", "Decision support"],
  },
] as const;

const workflow = [
  { step: "01", title: "Capture", description: "Collect field, device, and project activity data from solution sites." },
  { step: "02", title: "Validate", description: "Review and structure data for consistency, quality, and traceability." },
  { step: "03", title: "Analyze", description: "Convert data into performance indicators and impact insights." },
  { step: "04", title: "Report", description: "Share clear dashboards and reports with communities, partners, and investors." },
] as const;

const metrics = [
  { label: "Energy output", value: "kWh / MW", note: "Track clean generation and system performance." },
  { label: "Emissions impact", value: "tCO2e", note: "Estimate avoided emissions across interventions." },
  { label: "Community reach", value: "Households", note: "Measure adoption and people served." },
  { label: "Resource savings", value: "Fuel / Water", note: "Monitor efficiency gains from climate-smart practices." },
] as const;

export default function TechnologyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="border-b border-emerald-900/40 bg-[radial-gradient(circle_at_top_right,_rgba(20,184,166,0.18),_transparent_30%),linear-gradient(to_bottom,_#022c22,_#020617)]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Technology & Digital MRV</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Digital infrastructure for trusted climate impact.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Greenova&apos;s technology layer connects projects on the ground with clear data in the cloud.
            By combining digital MRV, IoT-ready telemetry, and map-based visibility, we make climate
            outcomes easier to measure, manage, and share.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/investment-center" className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-7 py-3.5 text-base font-semibold text-slate-950 transition hover:bg-emerald-300">
              See Investment Case
            </Link>
            <Link href="/solutions/solar-energy" className="inline-flex items-center justify-center rounded-full border border-slate-500 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition hover:border-emerald-300 hover:bg-white/10">
              Explore Solutions
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Core Capabilities</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">One platform to monitor real-world climate action.</h2>
          <p className="mt-4 leading-7 text-slate-300">
            The platform is designed to support every Greenova solution area with consistent data,
            operational visibility, and impact reporting.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {capabilities.map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-7">
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{item.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-800 bg-slate-900/40 px-6 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">How It Works</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">From field data to verified impact.</h2>
            <p className="mt-4 leading-7 text-slate-300">
              Greenova&apos;s MRV workflow is built to keep data simple, useful, and trustworthy. It
              supports operational decisions today and stronger reporting as projects scale.
            </p>
            <div className="mt-8 rounded-3xl border border-emerald-900/50 bg-emerald-950/40 p-6">
              <p className="text-sm font-semibold text-emerald-200">Designed for transparency</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Every metric is intended to be traceable back to project activity, helping partners,
                communities, and investors understand what is working and where to improve.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {workflow.map((item) => (
              <div key={item.step} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6">
                <p className="text-sm font-semibold text-emerald-300">{item.step}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Monitoring Snapshot</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Indicative metrics the platform can track.</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
                  <p className="text-sm text-slate-400">{metric.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-emerald-300">{metric.value}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{metric.note}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-emerald-950 to-slate-900 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Geospatial & Field Visibility</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">Built for map-based project understanding.</h2>
            <p className="mt-4 leading-7 text-slate-300">
              The technology roadmap includes an interactive project map (planned with free
              OpenStreetMap/Leaflet) to show where solutions are deployed and how they perform across
              regions.
            </p>
            <div className="mt-6 rounded-2xl border border-emerald-900/50 bg-slate-950/40 p-6">
              <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <p className="font-medium text-white">Project Map (Planned)</p>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/30">Free stack</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  "Solar sites",
                  "Clean cooking zones",
                  "Agri clusters",
                  "Waste hubs",
                  "Restoration areas",
                  "Biogas units",
                ].map((label) => (
                  <div key={label} className="rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-4 text-center text-xs font-medium text-slate-300">
                    {label}
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-400">
                Map and live telemetry integrations will be added using free/open tools without paid APIs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl border border-emerald-800/60 bg-emerald-950/40 p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold text-white">Technology that supports every Greenova solution.</h2>
            <p className="mt-3 leading-7 text-slate-300">
              Explore the solution portfolio or review the investment model behind the platform.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/solutions/solar-energy" className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-7 py-3.5 text-base font-semibold text-slate-950 transition hover:bg-emerald-300">
              Explore Solutions
            </Link>
            <Link href="/investment-center" className="inline-flex items-center justify-center rounded-full border border-slate-500 px-7 py-3.5 text-base font-semibold text-white transition hover:border-emerald-300 hover:bg-white/5">
              Investment Center
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
