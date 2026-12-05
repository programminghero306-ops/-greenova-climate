import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Greenova Climate Solutions' mission, vision, governance approach, and commitment to climate resilience in Bangladesh.",
};

const values = [
  {
    title: "Climate Integrity",
    description:
      "We prioritize solutions that reduce emissions, strengthen resilience, and deliver measurable environmental value.",
  },
  {
    title: "Community First",
    description:
      "Projects are designed around real local needs, creating healthier homes, safer livelihoods, and shared opportunity.",
  },
  {
    title: "Transparency",
    description:
      "We build trust through clear reporting, responsible governance, and impact that can be tracked and verified.",
  },
  {
    title: "Practical Innovation",
    description:
      "We use proven, scalable technologies and digital tools to turn climate ambition into action on the ground.",
  },
] as const;

const sdgFocus = [
  "Affordable & Clean Energy",
  "Good Health & Well-Being",
  "Climate Action",
  "Sustainable Cities & Communities",
  "Responsible Consumption",
  "Life on Land",
] as const;

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="border-b border-emerald-900/30 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">About Greenova</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Building practical climate solutions for Bangladesh.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Greenova Climate Solutions is a proposed climate-focused platform designed to deliver
            high-impact, community-centered projects across clean energy, clean cooking, waste,
            agriculture, nature restoration, and biogas. Our purpose is to make climate action
            measurable, inclusive, and scalable.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:px-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Our Mission</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-950">Turn climate commitment into real outcomes.</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Our mission is to design and deliver climate solutions that reduce emissions, improve
            quality of life, and strengthen resilience for communities across Bangladesh. We focus on
            projects that are practical to implement, financially responsible, and ready for transparent
            impact tracking.
          </p>
        </div>
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Our Vision</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-950">A resilient, low-carbon future for every community.</h2>
          <p className="mt-4 leading-7 text-slate-700">
            We envision a Bangladesh where clean energy is accessible, homes are healthier, land and
            resources are restored, and climate progress is visible through trusted data. Greenova
            brings solutions, people, and technology together to make that future possible.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-10">
        <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Why Bangladesh</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">Climate action where it matters most.</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Bangladesh faces growing climate risks&mdash;from extreme heat and flooding to pressure on
              energy, agriculture, and public health. At the same time, the country has powerful
              opportunities to lead with community-driven adaptation and low-carbon growth.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              Greenova&apos;s approach responds to this reality by combining local relevance with scalable
              systems: clean household energy, smarter resource use, restored ecosystems, and digital
              monitoring that supports accountable decision-making.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-950 p-7 text-slate-100">
            <h3 className="text-lg font-semibold text-white">What guides our work</h3>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-slate-300">
              <li className="flex gap-3"><span className="mt-1 h-2 w-2 flex-none rounded-full bg-emerald-400" />Community-centered project design</li>
              <li className="flex gap-3"><span className="mt-1 h-2 w-2 flex-none rounded-full bg-emerald-400" />Climate resilience and emissions reduction</li>
              <li className="flex gap-3"><span className="mt-1 h-2 w-2 flex-none rounded-full bg-emerald-400" />Responsible use of capital and resources</li>
              <li className="flex gap-3"><span className="mt-1 h-2 w-2 flex-none rounded-full bg-emerald-400" />Digital MRV for transparent impact</li>
              <li className="flex gap-3"><span className="mt-1 h-2 w-2 flex-none rounded-full bg-emerald-400" />Partnerships built for long-term scale</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Core Values</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">The principles behind every Greenova project.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200">
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                    <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.707-9.293a1 1 0 0 0-1.414-1.414L9 10.586 7.707 9.293a1 1 0 0 0-1.414 1.414l2 2a1 1 0 0 0 1.414 0l4-4Z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{value.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:px-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Governance & Operating Model</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-950">Built for accountability and long-term stewardship.</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Greenova is being developed with a governance model centered on transparency, prudent
            financial management, and measurable delivery. The operating approach combines local
            implementation partners, structured project oversight, and digital reporting to keep
            stakeholders informed.
          </p>
          <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-600">
            <li className="flex gap-3"><span className="mt-1 h-2 w-2 flex-none rounded-full bg-teal-500" />Clear portfolio planning and phased deployment</li>
            <li className="flex gap-3"><span className="mt-1 h-2 w-2 flex-none rounded-full bg-teal-500" />Partner-led execution with defined responsibilities</li>
            <li className="flex gap-3"><span className="mt-1 h-2 w-2 flex-none rounded-full bg-teal-500" />Impact reporting designed for investor and community trust</li>
          </ul>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">SDG Alignment</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-950">Aligned with global sustainability priorities.</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Greenova&apos;s portfolio supports key Sustainable Development Goals by connecting climate
            action with health, clean energy access, resilient communities, and ecosystem protection.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {sdgFocus.map((item) => (
              <span key={item} className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 lg:px-10">
        <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Global Partnership</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
              Rooted in Bangladesh. Open to the world.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Greenova&apos;s project locations are based in Bangladesh, with solution areas spanning
              clean energy, clean cooking, waste recovery, climate-smart agriculture, afforestation,
              and biogas. We welcome collaboration with partners, investors, and experts across regions.
            </p>
            <p className="mt-5 text-lg font-medium text-emerald-800">
              Partner with Greenova from anywhere in the world.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {["Bangladesh (Project Hub)", "Asia", "Middle East", "Europe", "North America", "Australia"].map((label) => (
                <span
                  key={label}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${
                    label === "Bangladesh (Project Hub)"
                      ? "bg-emerald-100 text-emerald-800 ring-emerald-200"
                      : "bg-slate-50 text-slate-600 ring-slate-200"
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-950 p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-white">Bangladesh project locations</p>
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200 ring-1 ring-emerald-400/30">
                Global view
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
              <div className="relative">
                <Image
                  src="/images/world-map.webp"
                  alt="World map showing Bangladesh highlighted as Greenova's project hub with global partner connections"
                  width={1280}
                  height={640}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="h-auto w-full opacity-80"
                />
                <div className="pointer-events-none absolute inset-0 bg-emerald-950/20" />

                {/* Bangladesh marker (approximate position on equirectangular world map) */}
                <div className="absolute left-[69.5%] top-[46.5%] -translate-x-1/2 -translate-y-1/2">
                  <span className="absolute -inset-3 rounded-full bg-emerald-400/20" />
                  <span className="absolute -inset-1.5 rounded-full bg-emerald-400/30" />
                  <span className="relative block h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white" />
                </div>
                <div className="absolute left-[70.8%] top-[42%] rounded-md bg-slate-950/85 px-2 py-1 text-[10px] font-semibold text-emerald-200 ring-1 ring-emerald-400/30 sm:text-xs">
                  Bangladesh
                  <span className="ml-1 font-normal text-slate-300">Project Hub</span>
                </div>

                {/* Partner markers */}
                <div className="absolute left-[22%] top-[38%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 ring-2 ring-slate-900" title="North America" />
                <div className="absolute left-[48%] top-[32%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 ring-2 ring-slate-900" title="Europe" />
                <div className="absolute left-[61%] top-[44%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 ring-2 ring-slate-900" title="Middle East" />
                <div className="absolute left-[76%] top-[60%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 ring-2 ring-slate-900" title="Southeast Asia" />
                <div className="absolute left-[82%] top-[72%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 ring-2 ring-slate-900" title="Australia" />
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              Free world map image (Wikimedia Commons, public domain) with Greenova project hub overlay. No paid map service.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-3xl border border-amber-200 bg-amber-50 p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">Transparency Notice</p>
          <p className="mt-3 max-w-4xl leading-7 text-amber-950/80">
            Greenova is currently a proposed project concept at the pre-incorporation stage. Information
            presented on this website is for planning and stakeholder discussion purposes and will be
            updated as the project structure, registrations, and partnerships are formalized.
          </p>
          <div className="mt-6">
            <Link href="/investment-center" className="inline-flex items-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
              View Investment Center
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

