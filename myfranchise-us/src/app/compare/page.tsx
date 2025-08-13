"use client";

import { useState } from "react";
import Link from "next/link";

type CompareItem = {
  slug: string;
  name: string;
  investmentLow?: number | null;
  investmentHigh?: number | null;
  units?: number | null;
};

export default function ComparePage() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<CompareItem[]>([]);

  const fetchItem = async (slug: string): Promise<CompareItem | null> => {
    try {
      const res = await fetch(`/api/franchises/${slug}`);
      if (!res.ok) return null;
      const data = await res.json();
      const latest = data.stats?.[data.stats.length - 1] ?? null;
      return {
        slug: data.slug,
        name: data.name,
        investmentLow: latest?.initialInvestmentLowUsd ?? null,
        investmentHigh: latest?.initialInvestmentHighUsd ?? null,
        units: latest?.unitsTotal ?? null,
      };
    } catch {
      return null;
    }
  };

  const onCompare = async () => {
    setLoading(true);
    const [ia, ib] = await Promise.all([fetchItem(a.trim()), fetchItem(b.trim())]);
    setItems([ia, ib].filter(Boolean) as CompareItem[]);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <nav className="text-sm text-neutral-600 mb-6">
        <Link href="/" className="hover:underline">Home</Link> / Compare
      </nav>
      <h1 className="text-2xl font-semibold">Compare Franchises</h1>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        <input placeholder="slug A (e.g., mcdonalds)" value={a} onChange={(e) => setA(e.target.value)} className="border rounded px-3 py-2" />
        <input placeholder="slug B (e.g., subway)" value={b} onChange={(e) => setB(e.target.value)} className="border rounded px-3 py-2" />
      </div>
      <button onClick={onCompare} className="mt-3 px-4 py-2 rounded bg-black text-white" disabled={loading || !a || !b}>
        {loading ? "Loading..." : "Compare"}
      </button>

      {items.length === 2 && (
        <div className="mt-8 grid grid-cols-2 gap-6">
          {items.map((it) => (
            <div key={it.slug} className="rounded border p-4">
              <h2 className="font-medium text-lg">{it.name}</h2>
              <p className="text-sm text-neutral-600">{it.slug}</p>
              <div className="mt-4 space-y-2">
                <div>
                  <p className="text-sm text-neutral-500">Initial Investment</p>
                  <p className="font-medium">{formatCurrencyRange(it.investmentLow, it.investmentHigh)}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">Units (latest year)</p>
                  <p className="font-medium">{it.units ?? "N/A"}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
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