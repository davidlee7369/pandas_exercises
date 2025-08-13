"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewFranchisePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    slug: "",
    sector: "",
    subSector: "",
    investmentLow: "",
    investmentHigh: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/franchises", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          slug: form.slug || slugify(form.name),
          sector: form.sector,
          subSector: form.subSector || undefined,
          initialInvestmentLowUsd: form.investmentLow ? Number(form.investmentLow) : undefined,
          initialInvestmentHighUsd: form.investmentHigh ? Number(form.investmentHigh) : undefined,
        }),
      });
      if (!res.ok) throw new Error("Failed to create");
      const created = await res.json();
      router.push(`/franchises/${created.slug}`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to create franchise";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold">Add Franchise</h1>
      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input name="name" value={form.name} onChange={onChange} className="w-full border rounded px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Slug</label>
          <input name="slug" value={form.slug} onChange={onChange} className="w-full border rounded px-3 py-2" placeholder="auto from name" />
        </div>
        <div>
          <label className="block text-sm mb-1">Sector</label>
          <input name="sector" value={form.sector} onChange={onChange} className="w-full border rounded px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Sub-sector</label>
          <input name="subSector" value={form.subSector} onChange={onChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-1">Initial Investment Low (USD)</label>
            <input name="investmentLow" value={form.investmentLow} onChange={onChange} className="w-full border rounded px-3 py-2" inputMode="numeric" />
          </div>
          <div>
            <label className="block text-sm mb-1">Initial Investment High (USD)</label>
            <input name="investmentHigh" value={form.investmentHigh} onChange={onChange} className="w-full border rounded px-3 py-2" inputMode="numeric" />
          </div>
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button disabled={submitting} className="px-4 py-2 rounded bg-black text-white disabled:opacity-50">
          {submitting ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}