import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore Greenova's six flagship climate solutions across solar energy, clean cooking, waste, agriculture, afforestation, and biogas.",
};

const solutions = [
  {
    title: "Solar Energy",
    href: "/solutions/solar-energy",
    sector: "Clean Energy",
    description:
      "Utility-scale and off-grid solar systems that expand reliable, low-carbon power for communities and businesses.",
    image: "/images/solar.webp",
    imageAlt: "Solar energy project illustration for Greenova clean power solutions",
  },
  {
    title: "Bondhu Chula",
    href: "/solutions/bondhu-chula",
    sector: "Clean Cooking",
    description:
      "Efficient clean cookstoves that reduce household smoke, lower fuel use, and improve family health outcomes.",
    image: "/images/bondhu-chula.webp",
    imageAlt: "Bondhu Chula clean cooking solution illustration",
  },
  {
    title: "Waste Management",
    href: "/solutions/waste-management",
    sector: "Circular Economy",
    description:
      "Municipal and organic waste recovery models that cut pollution and turn waste into usable value.",
    image: "/images/waste-management.webp",
    imageAlt: "Waste management and circular economy solution illustration",
  },
  {
    title: "Climate-Smart Agriculture",
    href: "/solutions/climate-smart-agriculture",
    sector: "Agriculture",
    description:
      "AWD irrigation and farmer support practices that save water, reduce methane, and protect livelihoods.",
    image: "/images/climate.webp",
    imageAlt: "Climate-smart agriculture solution illustration",
  },
  {
    title: "Afforestation & Biodiversity",
    href: "/solutions/afforestation-biodiversity",
    sector: "Nature Restoration",
    description:
      "Native tree restoration with digital tracking to rebuild ecosystems and strengthen climate resilience.",
    image: "/images/biodiversity.webp",
    imageAlt: "Afforestation and biodiversity restoration illustration",
  },
  {
    title: "Biogas & Industrial Efficiency",
    href: "/solutions/biogas-industrial-efficiency",
    sector: "Waste-to-Energy",
    description:
      "Biogas systems and industrial efficiency measures that lower emissions and unlock productive energy.",
    image: "/images/biogas.webp",
    imageAlt: "Biogas and industrial efficiency solution illustration",
  },
] as const;

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Our Solutions</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Climate solutions built for real-world impact.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Six flagship solution areas designed to reduce emissions, strengthen resilience, and support
            sustainable growth across Bangladesh.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {solutions.map((solution) => (
            <Link
              key={solution.href}
              href={solution.href}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              <div className="overflow-hidden bg-slate-100">
                <Image
                  src={solution.image}
                  alt={solution.imageAlt}
                  width={1122}
                  height={1402}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="h-72 w-full object-cover transition duration-300 group-hover:scale-[1.02] sm:h-80"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                    {solution.sector}
                  </span>
                  <span className="text-sm font-medium text-emerald-700 transition group-hover:translate-x-1">
                    View solution <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-slate-950">{solution.title}</h2>
                <p className="mt-3 flex-1 text-base leading-7 text-slate-600">{solution.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
