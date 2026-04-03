"use client";

import { useState } from "react";

export default function AccountsPayablePage() {
  const [apVolume, setApVolume] = useState("");
  const [avgInvoice, setAvgInvoice] = useState("");
  const [paymentTerms, setPaymentTerms] = useState("");
  const [industry, setIndustry] = useState("");
  const [staffSize, setStaffSize] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apVolume.trim()) {
      setError("Please fill in monthly AP volume.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    const prompt = `Monthly AP Volume: ${apVolume}
Average Invoice Size: ${avgInvoice}
Current Payment Terms: ${paymentTerms}
Industry: ${industry}
AP Staff Size: ${staffSize}`;
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(175, 80%, 40%)" }}>
            AI Accounts Payable Optimization Report
          </h1>
          <p className="text-gray-400">
            Generate AP workflow analysis with payment scheduling optimization and vendor relationship reports.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Monthly AP Volume *</label>
            <input value={apVolume} onChange={(e) => setApVolume(e.target.value)} placeholder="e.g. $500,000 per month" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Average Invoice Size</label>
            <input value={avgInvoice} onChange={(e) => setAvgInvoice(e.target.value)} placeholder="e.g. $2,500" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Current Payment Terms</label>
            <select value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-teal-500 transition-colors">
              <option value="">Select current terms</option>
              <option>Due on Receipt</option>
              <option>Net 15</option>
              <option>Net 30 (industry standard)</option>
              <option>Net 45</option>
              <option>Net 60</option>
              <option>Net 90</option>
              <option>Mixed / Varies by vendor</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Industry</label>
            <input value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="e.g. Manufacturing, Healthcare, Retail" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">AP Staff Size</label>
            <select value={staffSize} onChange={(e) => setStaffSize(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-teal-500 transition-colors">
              <option value="">Select staff size</option>
              <option>1 person (sole AP clerk)</option>
              <option>2-3 people</option>
              <option>4-6 people</option>
              <option>7-10 people</option>
              <option>10+ people (large AP department)</option>
            </select>
          </div>
          {error && <p className="text-sm" style={{ color: "hsl(175, 80%, 40%)" }}>{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(175, 80%, 35%)" }}>
            {loading ? "Analyzing AP Workflow..." : "Generate AP Optimization Report"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">{output}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
