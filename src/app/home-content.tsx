"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

const flagshipSolutions = [
  {
    title: "Solar Energy",
    href: "/solutions/solar-energy",
    sector: "Clean Energy",
    description:
      "Utility-scale and off-grid solar systems that expand reliable, low-carbon power for communities and businesses.",
    accent: "bg-amber-100 text-amber-800 ring-amber-200",
    image: "/images/solar.png",
    imageAlt: "Solar energy project illustration for Greenova clean power solutions",
  },
  {
    title: "Bondhu Chula",
    href: "/solutions/bondhu-chula",
    sector: "Clean Cooking",
    description:
      "Efficient clean cookstoves that reduce household smoke, lower fuel use, and improve family health outcomes.",
    accent: "bg-orange-100 text-orange-800 ring-orange-200",
    image: "/images/bondhu-chula.png",
    imageAlt: "Bondhu Chula clean cooking solution illustration",
  },
  {
    title: "Waste Management",
    href: "/solutions/waste-management",
    sector: "Circular Economy",
    description:
      "Municipal and organic waste recovery models that cut pollution and turn waste into usable value.",
    accent: "bg-lime-100 text-lime-800 ring-lime-200",
    image: "/images/waste-management.png",
    imageAlt: "Waste management and circular economy solution illustration",
  },
  {
    title: "Climate-Smart Agriculture",
    href: "/solutions/climate-smart-agriculture",
    sector: "Agriculture",
    description:
      "AWD irrigation and farmer support practices that save water, reduce methane, and protect livelihoods.",
    accent: "bg-emerald-100 text-emerald-800 ring-emerald-200",
    image: "/images/climate.png",
    imageAlt: "Climate-smart agriculture solution illustration",
  },
  {
    title: "Afforestation & Biodiversity",
    href: "/solutions/afforestation-biodiversity",
    sector: "Nature Restoration",
    description:
      "Native tree restoration with digital tracking to rebuild ecosystems and strengthen climate resilience.",
    accent: "bg-teal-100 text-teal-800 ring-teal-200",
    image: "/images/biodiversity.png",
    imageAlt: "Afforestation and biodiversity restoration illustration",
  },
  {
    title: "Biogas & Industrial Efficiency",
    href: "/solutions/biogas-industrial-efficiency",
    sector: "Waste-to-Energy",
    description:
      "Biogas systems and industrial efficiency measures that lower emissions and unlock productive energy.",
    accent: "bg-cyan-100 text-cyan-800 ring-cyan-200",
    image: "/images/biogas.png",
    imageAlt: "Biogas and industrial efficiency solution illustration",
  },
] as const;

const impactSummary = [
  {
    value: "6",
    label: "Flagship solution areas",
    detail: "A connected portfolio spanning energy, homes, land, and industry.",
  },
  {
    value: "10-Year",
    label: "Investment roadmap",
    detail: "A phased plan designed to move from pilot action to national scale.",
  },
  {
    value: "MRV-Ready",
    label: "Digital impact tracking",
    detail: "Built for transparent monitoring, reporting, and verification of outcomes.",
  },
  {
    value: "Bangladesh",
    label: "Climate-first focus",
    detail: "Solutions shaped for local communities, ecosystems, and growth needs.",
  },
] as const;

const visionPillars = [
  {
    title: "Practical climate action",
    description:
      "We prioritize solutions that can be deployed in real communities and measured in real outcomes.",
  },
  {
    title: "Inclusive growth",
    description:
      "Our work supports healthier homes, resilient livelihoods, and sustainable economic opportunity.",
  },
  {
    title: "Transparent impact",
    description:
      "Every initiative is designed to be trackable, accountable, and ready for long-term stewardship.",
  },
] as const;

export default function HomeContent() {
  const { language } = useLanguage();

  const headline =
    language === "bn"
      ? "সবুজ ও জলবায়ু-সহনশীল বাংলাদেশ গড়ার বাস্তব সমাধান।"
      : "Climate solutions that power a greener, more resilient Bangladesh.";

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero / Vision */}
      <section className="relative overflow-hidden border-b border-emerald-900/40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.22),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(20,184,166,0.18),_transparent_30%),linear-gradient(to_bottom,_#022c22,_#020617)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-28">
          <div>
            <p className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium tracking-wide text-emerald-200">
              Greenova Climate Solutions
            </p>
            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {headline}
            </h1>
            <div className="mt-8 max-w-3xl">
              <Image
                src="/images/greenova-homepage.png"
                alt="Greenova climate solutions landscape representing a greener and more resilient Bangladesh"
                width={1672}
                height={941}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 768px"
                className="h-auto w-full rounded-2xl border border-emerald-800/40 object-cover shadow-lg"
              />
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Greenova is building a practical climate platform that connects clean energy,
              sustainable communities, and digital impact tracking. Our vision is to turn
              climate ambition into measurable progress for people, nature, and the economy.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/solutions/solar-energy"
                className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-7 py-3.5 text-base font-semibold text-slate-950 transition hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Explore Solutions
              </Link>
              <Link
                href="/investment-center"
                className="inline-flex items-center justify-center rounded-full border border-slate-500 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition hover:border-emerald-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Visit Investment Center
              </Link>
            </div>

            <dl className="mt-12 grid gap-6 sm:grid-cols-3">
              <div className="border-t border-emerald-800/60 pt-4">
                <dt className="text-sm font-medium text-emerald-200">Vision</dt>
                <dd className="mt-2 text-sm leading-6 text-slate-300">
                  A climate-ready Bangladesh powered by trusted, scalable solutions.
                </dd>
              </div>
              <div className="border-t border-emerald-800/60 pt-4">
                <dt className="text-sm font-medium text-emerald-200">Mission</dt>
                <dd className="mt-2 text-sm leading-6 text-slate-300">
                  Deliver high-impact projects that cut emissions and improve daily life.
                </dd>
              </div>
              <div className="border-t border-emerald-800/60 pt-4">
                <dt className="text-sm font-medium text-emerald-200">Approach</dt>
                <dd className="mt-2 text-sm leading-6 text-slate-300">
                  Community-rooted implementation backed by clear data and accountability.
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl border border-emerald-800/50 bg-slate-900/60 p-8 shadow-2xl shadow-emerald-950/30 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Our Vision in Action
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-white">
              One platform. Six solutions. Measurable climate impact.
            </h2>
            <p className="mt-4 leading-7 text-slate-300">
              From clean cooking to solar power and nature restoration, Greenova brings
              together the solutions Bangladesh needs to grow sustainably while protecting
              communities on the front line of climate change.
            </p>

            <div className="mt-8 space-y-5">
              {visionPillars.map((pillar) => (
                <div key={pillar.title} className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="h-4 w-4"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.2 7.25a1 1 0 0 1-1.42 0l-3.8-3.8A1 1 0 0 1 5.704 8.74l3.09 3.09 6.49-6.536a1 1 0 0 1 1.42-.004Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-300">{pillar.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Solution Areas */}
      <section className="bg-slate-50 px-6 py-20 text-slate-900 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Flagship Solution Areas
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              A portfolio built for real-world climate impact.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Greenova&apos;s flagship solutions address the most urgent climate and development
              needs&mdash;from clean energy access to sustainable land use and circular resource systems.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {flagshipSolutions.map((solution) => (
              <Link
                key={solution.href}
                href={solution.href}
                className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${solution.accent}`}
                  >
                    {solution.sector}
                  </span>
                  <span className="text-sm font-medium text-emerald-700 transition group-hover:translate-x-1">
                    Learn more <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-slate-950">{solution.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">{solution.description}</p>
                <div className="mt-5 overflow-hidden rounded-xl">
                  <Image
                    src={solution.image}
                    alt={solution.imageAlt}
                    width={1122}
                    height={1402}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="h-auto w-full rounded-xl object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-6 h-1.5 w-16 rounded-full bg-emerald-500/80" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Transparency */}
      <section className="border-b border-slate-200 bg-white px-6 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Trust & Transparency
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
              Built on responsibility and measurable impact.
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M3.5 12h17M12 4c2.5 2.2 4 4.9 4 8s-1.5 5.8-4 8c-2.5-2.2-4-4.9-4-8s1.5-5.8 4-8Z" />
                </svg>
              </div>
              <p className="mt-4 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                SDG Aligned
              </p>
              <p className="mt-3 max-w-xs text-sm leading-6 text-slate-600">
                Prioritizing goals for climate action, clean energy, health, and resilient communities.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-teal-200">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3 19 6v5c0 5-3 7.5-7 9-4-1.5-7-4-7-9V6l7-3Z" />
                  <path d="m9 12 2 2 4-5" />
                </svg>
              </div>
              <p className="mt-4 inline-flex rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
                ESG Commitment
              </p>
              <p className="mt-3 max-w-xs text-sm leading-6 text-slate-600">
                Responsible practices that support people, protect nature, and strengthen governance.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 19h16M7 16V9m5 7V5m5 11v-7" />
                  <path d="m7 9 3 2 4-4 3 2" />
                </svg>
              </div>
              <p className="mt-4 inline-flex rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-800 ring-1 ring-cyan-200">
                Digital MRV & Transparency
              </p>
              <p className="mt-3 max-w-xs text-sm leading-6 text-slate-600">
                Data-driven tracking designed to make progress clear, verifiable, and accountable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Summary */}
      <section className="border-y border-emerald-900/40 bg-emerald-950 px-6 py-20 text-white sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Impact Summary
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Designed to deliver measurable progress.
              </h2>
              <p className="mt-4 text-lg leading-8 text-emerald-100/80">
                Greenova combines on-the-ground climate solutions with a digital-ready framework
                for tracking results. The goal is simple: create lasting environmental value while
                improving resilience and opportunity for communities across Bangladesh.
              </p>
            </div>
            <div className="rounded-3xl border border-emerald-800 bg-emerald-900/40 p-6 text-sm leading-7 text-emerald-50/90">
              <p className="font-semibold text-white">What impact means at Greenova</p>
              <p className="mt-2">
                Lower emissions, cleaner air, healthier homes, productive land, and transparent
                reporting that helps partners and communities see progress clearly.
              </p>
            </div>
          </div>

          <dl className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {impactSummary.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-emerald-800/80 bg-slate-950/30 p-7"
              >
                <dt className="text-sm font-medium uppercase tracking-wide text-emerald-200">
                  {item.label}
                </dt>
                <dd className="mt-4 text-4xl font-semibold tracking-tight text-white">{item.value}</dd>
                <p className="mt-3 text-sm leading-6 text-emerald-100/75">{item.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white px-6 py-20 text-slate-900 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-8 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Join the Greenova Mission
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Build climate resilience with solutions that matter.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Discover how Greenova is shaping a cleaner future, or connect with the investment
              vision behind the platform.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row lg:mt-0 lg:flex-col">
            <Link
              href="/solutions/solar-energy"
              className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              Explore Solutions
            </Link>
            <Link
              href="/investment-center"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-900 transition hover:border-emerald-400 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              Visit Investment Center
            </Link>
          </div>
        </div>

        <footer className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-slate-200 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Greenova Climate Solutions. Building practical climate impact for Bangladesh.</p>
          <p className="text-slate-400">Proposed project concept &middot; pre-incorporation stage</p>
        </footer>
      </section>
    </main>
  );
}
