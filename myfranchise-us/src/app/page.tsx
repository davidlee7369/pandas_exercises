"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { type Franchise } from "@/types";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Franchise[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const fetchResults = async () => {
      if (!query) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const res = await fetch(`/api/franchises?query=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as Franchise[];
        setResults(data);
      } catch (_err) {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    const id = setTimeout(fetchResults, 250);
    return () => {
      controller.abort();
      clearTimeout(id);
    };
  }, [query]);

  return (
    <div className="min-h-screen px-6 py-10 max-w-5xl mx-auto">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">MyFranchise US</h1>
        <nav className="flex items-center gap-3 text-sm">
          <Link href="/compare" className="hover:underline">Compare</Link>
          <Link href="/franchises/new" className="hover:underline">Add Franchise</Link>
        </nav>
      </header>

      <section className="mt-10">
        <label className="block text-sm text-neutral-600 mb-2">Search US franchises</label>
        <input
          className="w-full rounded-md border border-neutral-300 px-4 py-3 outline-none focus:ring-2 ring-black"
          placeholder="e.g., McDonald’s, Subway, home services, coffee..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {loading && <p className="mt-3 text-sm text-neutral-500">Searching...</p>}
        {!loading && query && results.length === 0 && (
          <p className="mt-3 text-sm text-neutral-500">No results.</p>
        )}

        <ul className="mt-6 divide-y">
          {results.map((franchise) => (
            <li key={franchise.id} className="py-4 flex items-center justify-between">
              <div>
                <Link className="font-medium hover:underline" href={`/franchises/${franchise.slug}`}>
                  {franchise.name}
                </Link>
                <p className="text-sm text-neutral-600">{franchise.sector}{franchise.subSector ? ` • ${franchise.subSector}` : ""}</p>
              </div>
              <div className="text-sm text-right text-neutral-600">
                <p>
                  Initial investment: {formatCurrencyRange(franchise.initialInvestmentLowUsd, franchise.initialInvestmentHighUsd)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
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
