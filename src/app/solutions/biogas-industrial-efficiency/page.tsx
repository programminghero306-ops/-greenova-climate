import Image from "next/image";

export default function BiogasIndustrialEfficiencyPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Flagship Solution</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Biogas &amp; Industrial Efficiency</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
          Waste-to-energy biogas systems and industrial efficiency audits for lower emissions.
        </p>
        <div className="mt-8">
          <Image
            src="/images/biogas.webp"
            alt="Biogas and industrial efficiency system converting waste to clean energy"
            width={1122}
            height={1402}
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="h-auto w-full rounded-2xl object-cover shadow-sm"
          />
        </div>
      </section>
    </main>
  );
}

