"use client";

import { useMemo } from "react";

const RECURRING = [
  { d: "2026-03-01", dsc: "Rent Payment", amt: -2200, cat: "R-Housing" },
  { d: "2026-03-01", dsc: "Netflix", amt: -15.99, cat: "R-Streaming" },
  { d: "2026-03-01", dsc: "Spotify", amt: -10.99, cat: "R-Streaming" },
  { d: "2026-03-01", dsc: "Electric Bill", amt: -145, cat: "R-Utilities" },
  { d: "2026-03-01", dsc: "Internet", amt: -79.99, cat: "R-Utilities" },
  { d: "2026-03-01", dsc: "Car Insurance", amt: -125, cat: "R-Insurance" },
  { d: "2026-03-01", dsc: "Health Insurance", amt: -350, cat: "R-Insurance" },
  { d: "2026-03-01", dsc: "Gym", amt: -49.99, cat: "R-Fitness" },
  { d: "2026-03-01", dsc: "ChatGPT", amt: -20, cat: "R-Subscription" },
  { d: "2026-03-01", dsc: "Adobe CC", amt: -54.99, cat: "R-Subscription" },
];

const GROUPS: Record<string, { label: string; icon: string }> = {
  "R-Housing": { label: "Housing", icon: "🏠" },
  "R-Utilities": { label: "Utilities", icon: "💡" },
  "R-Streaming": { label: "Streaming", icon: "📺" },
  "R-Insurance": { label: "Insurance", icon: "🛡️" },
  "R-Fitness": { label: "Fitness", icon: "💪" },
  "R-Subscription": { label: "Subscriptions", icon: "🔄" },
};

export default function RecurringPage() {
  const grouped = useMemo(() => {
    const g: Record<string, { items: typeof RECURRING; total: number }> = {};
    RECURRING.forEach((t) => {
      if (!g[t.cat]) g[t.cat] = { items: [], total: 0 };
      g[t.cat].items.push(t);
      g[t.cat].total += Math.abs(t.amt);
    });
    return g;
  }, []);

  const totalMonthly = Object.values(grouped).reduce((s, g) => s + g.total, 0);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold" style={{ color: "#000080" }}>Recurring</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-700">Monthly Total</p>
          <p className="text-2xl font-bold" style={{ color: "#008080" }}>${totalMonthly.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
          <p className="text-sm text-purple-700">Subscriptions</p>
          <p className="text-2xl font-bold" style={{ color: "#000080" }}>{RECURRING.length}</p>
        </div>
        <div className="p-4 bg-red-50 rounded-lg border border-red-200">
          <p className="text-sm text-red-700">Largest</p>
          <p className="text-2xl font-bold text-red-600">$2,200</p>
        </div>
      </div>

      <div className="space-y-4">
        {Object.entries(grouped).map(([cat, data]) => {
          const info = GROUPS[cat] || { label: cat.replace("R-", ""), icon: "📋" };
          return (
            <div key={cat} className="p-4 bg-white rounded-lg border">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold">
                  <span className="mr-2">{info.icon}</span>
                  {info.label}
                </h2>
                <span className="font-bold" style={{ color: "#008080" }}>${data.total.toLocaleString()}/mo</span>
              </div>
              <div className="space-y-2">
                {data.items.map((t, i) => (
                  <div key={i} className="flex justify-between py-2 border-b last:border-0">
                    <span className="text-sm">{t.dsc}</span>
                    <span className="text-sm font-medium">${Math.abs(t.amt).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
