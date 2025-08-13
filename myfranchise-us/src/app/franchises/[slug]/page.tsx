import { prisma } from "@/lib/prisma";
import Link from "next/link";

async function getFranchise(slug: string) {
  const franchise = await prisma.franchise.findUnique({
    where: { slug },
    include: {
      stats: { orderBy: { year: "asc" } },
      sources: true,
    },
  });
  return franchise;
}

export default async function FranchiseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const franchise = await getFranchise(slug);
  if (!franchise) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-10">
        <p>Franchise not found.</p>
        <Link href="/" className="underline">Back</Link>
      </div>
    );
  }

  const latest = franchise.stats[franchise.stats.length - 1];

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <nav className="text-sm text-neutral-600 mb-6">
        <Link href="/" className="hover:underline">Home</Link> / {franchise.name}
      </nav>

      <h1 className="text-3xl font-semibold tracking-tight">{franchise.name}</h1>
      <p className="text-neutral-600 mt-1">{franchise.sector}{franchise.subSector ? ` • ${franchise.subSector}` : ""}</p>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-neutral-500">Initial Investment</p>
          <p className="text-lg font-medium">
            {formatCurrencyRange(latest?.initialInvestmentLowUsd, latest?.initialInvestmentHighUsd)}
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-neutral-500">Franchise Fee</p>
          <p className="text-lg font-medium">
            {formatCurrencyRange(latest?.franchiseFeeLowUsd, latest?.franchiseFeeHighUsd)}
          </p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-neutral-500">Royalty</p>
          <p className="text-lg font-medium">{latest?.royaltyFeePercent ? `${latest.royaltyFeePercent}% of gross` : "N/A"}</p>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold mb-3">Unit Count</h2>
        <ul className="text-sm text-neutral-700 space-y-1">
          {franchise.stats.map((s) => (
            <li key={s.id} className="flex justify-between border-b py-2">
              <span>{s.year}</span>
              <span>{s.unitsTotal ?? "N/A"}</span>
            </li>
          ))}
        </ul>
      </section>

      {franchise.description && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold mb-2">About</h2>
          <p className="text-neutral-700 whitespace-pre-line">{franchise.description}</p>
        </section>
      )}

      {franchise.sources.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold mb-2">Sources</h2>
          <ul className="list-disc pl-5 text-sm text-neutral-700">
            {franchise.sources.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noreferrer" className="underline">{s.title}</a> {s.year ? `(${s.year})` : ""}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function formatCurrencyRange(low?: number | null, high?: number | null) {
  if (!low && !high) return "N/A";
  const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  if (low && high) return `${fmt.format(low)} - ${fmt.format(high)}`;
  if (low) return `${fmt.format(low)}+`;
  return `${fmt.format(high!)} or less`;
}