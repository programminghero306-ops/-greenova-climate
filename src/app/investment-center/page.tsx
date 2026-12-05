import type { Metadata } from "next";
import Link from "next/link";
import InvestorInquiryForm from "./investor-inquiry-form";

export const metadata: Metadata = {
  title: "Investment Center",
  description:
    "Review Greenova's proposed portfolio model, capital allocation, and seed financing plan for climate solutions in Bangladesh.",
};

const usdToBdtRate = "1 USD = 124.54 BDT";

const portfolioRows = [
  {
    item: "Base Portfolio",
    amountUsd: "$150,000,000",
    amountBdt: "৳18,681,000,000",
    amountDisplay: "$150,000,000 (৳18,681,000,000)",
    short: "$150M base",
    note: "Core 10-year portfolio allocation across Greenova flagship solution areas.",
  },
  {
    item: "Risk Reserve",
    amountUsd: "$660,000",
    amountBdt: "৳82,196,400",
    amountDisplay: "$660,000 (৳82,196,400)",
    short: "$660,000 reserve",
    note: "Contingency reserve to support delivery resilience and risk management.",
  },
  {
    item: "Total Portfolio Value",
    amountUsd: "$150,660,000",
    amountBdt: "৳18,763,196,400",
    amountDisplay: "$150,660,000 (৳18,763,196,400)",
    short: "$150,660,000 total",
    note: "Combined base portfolio and reserve (total planned portfolio size).",
    highlight: true,
  },
  {
    item: "Seed Financing (Pilot Phase)",
    amountUsd: "$1,000,000",
    amountBdt: "৳124,540,000",
    amountDisplay: "$1,000,000 (৳124,540,000)",
    short: "$1,000,000 seed",
    note: "Initial seed allocation to launch pilots, validation, and early deployment.",
    seed: true,
  },
] as const;

const allocationAreas = [
  { area: "Solar Energy", focus: "Distributed and scalable clean power deployment." },
  { area: "Bondhu Chula (Clean Cooking)", focus: "Clean cookstove rollout and household adoption." },
  { area: "Waste Management", focus: "Circular waste recovery and local processing systems." },
  { area: "Climate-Smart Agriculture", focus: "Water-saving, low-emission farming practices." },
  { area: "Afforestation & Biodiversity", focus: "Native restoration and ecosystem stewardship." },
  { area: "Biogas & Industrial Efficiency", focus: "Waste-to-energy and efficiency improvements." },
] as const;

export default function InvestmentCenterPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="border-b border-emerald-900/30 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Investment Center</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl">
            A structured portfolio for scalable climate impact.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Greenova&apos;s proposed investment model combines a diversified climate-solutions portfolio
            with prudent risk planning and a focused seed phase. The goal is to move from pilot-ready
            action to long-term, measurable impact across Bangladesh.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {portfolioRows.map((item) => (
              <div key={item.item} className="rounded-2xl border border-emerald-900/50 bg-white/5 p-5">
                <p className="text-sm text-emerald-200">{item.item}</p>
                <p className="mt-2 text-xl font-semibold text-white">{item.amountUsd}</p>
                <p className="mt-1 text-sm text-slate-300">({item.amountBdt})</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Portfolio Overview</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">Proposed capital structure</h2>
          <p className="mt-4 leading-7 text-slate-600">
            The table below summarizes the proposed Greenova portfolio model. All money is shown as{" "}
            <span className="font-medium text-slate-800">USD first, BDT second</span> using the reference rate{" "}
            <span className="font-medium text-slate-800">{usdToBdtRate}</span>.
          </p>
        </div>

        <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left">
            <caption className="sr-only">Greenova proposed portfolio financial table</caption>
            <thead className="bg-slate-950 text-sm uppercase tracking-wide text-slate-200">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Portfolio Component</th>
                <th scope="col" className="px-6 py-4 font-semibold">Amount (USD first, BDT second)</th>
                <th scope="col" className="px-6 py-4 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {portfolioRows.map((row) => (
                <tr
                  key={row.item}
                  className={"highlight" in row ? "bg-emerald-50" : "seed" in row ? "bg-amber-50/60" : "bg-white"}
                >
                  <th scope="row" className="px-6 py-5 text-sm font-semibold text-slate-950">
                    {row.item}
                    {"highlight" in row && (
                      <span className="ml-3 inline-flex rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200">
                        Total
                      </span>
                    )}
                    {"seed" in row && (
                      <span className="ml-3 inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
                        Seed
                      </span>
                    )}
                  </th>
                  <td className="px-6 py-5 text-sm font-semibold text-slate-900">
                    <span className="block">{row.amountUsd}</span>
                    <span className="mt-1 block font-normal text-slate-600">({row.amountBdt})</span>
                  </td>
                  <td className="px-6 py-5 text-sm leading-6 text-slate-600">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
          <p className="font-medium text-slate-900">Key portfolio figures (USD first, BDT in brackets)</p>
          <p className="mt-2 leading-7">
            $150M base ({portfolioRows[0].amountBdt}), $660,000 reserve ({portfolioRows[1].amountBdt}), $150,660,000 total ({portfolioRows[2].amountBdt}), $1,000,000 seed ({portfolioRows[3].amountBdt}).
          </p>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-500">
          Figures reflect the proposed planning model and are subject to refinement during formal structuring, due diligence, and implementation planning.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-16 sm:px-8 lg:grid-cols-[1fr_1fr] lg:px-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Use of Capital</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-950">Diversified across six climate solution areas.</h2>
          <p className="mt-4 leading-7 text-slate-600">
            The portfolio is designed to balance impact and resilience by investing across complementary
            solution areas. This diversification supports community benefits while reducing concentration risk.
          </p>
          <div className="mt-6 space-y-4">
            {allocationAreas.map((item) => (
              <div key={item.area} className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
                <p className="font-medium text-slate-900">{item.area}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{item.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Seed Phase</p>
            <h2 className="mt-4 text-2xl font-semibold text-slate-950">$1,000,000 (৳124,540,000) to launch and validate.</h2>
            <p className="mt-4 leading-7 text-slate-700">
              The <span className="font-semibold">$1,000,000 (৳124,540,000) seed financing</span> is planned to support pilot deployment,
              local partnerships, baseline assessments, and the initial digital MRV setup needed to
              validate the model before scaling.
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">
              <li className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald-600" />Pilot projects across priority solution areas</li>
              <li className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald-600" />Community onboarding and partner mobilization</li>
              <li className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald-600" />Impact baseline and MRV readiness</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Investor & Partner Inquiry</p>
            <h2 className="mt-4 text-2xl font-semibold text-slate-950">Partner in the next phase of Greenova.</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Greenova welcomes conversations with mission-aligned investors, development partners, and
              implementation collaborators interested in climate-positive growth.
            </p>
            <p className="mt-3 text-sm leading-6 text-emerald-800">
              Based in Bangladesh, open to global partners. Remote inquiries welcome across time zones.
            </p>
            <div className="mt-6">
              <InvestorInquiryForm />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-3xl border border-amber-200 bg-amber-50 p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-800">Investment Disclosure</p>
          <p className="mt-3 max-w-4xl leading-7 text-amber-950/80">
            Greenova is currently a proposed project concept at the pre-incorporation stage. The figures
            and portfolio structure shown here are planning estimates for discussion purposes and do not
            constitute an offer to sell securities or a solicitation of investment.
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <Link href="/about" className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
              Learn About Greenova
            </Link>
            <Link href="/technology" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-emerald-400">
              View Technology
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
