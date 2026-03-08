"use client";

import { useState } from "react";

const PORTFOLIO = [
  { name: "Stocks", value: 90000, color: "#008080" },
  { name: "Bonds", value: 30000, color: "#000080" },
  { name: "Crypto", value: 15000, color: "#FFD700" },
  { name: "Cash", value: 15000, color: "#30D158" },
];

const PERFORMANCE = [
  { m: "Sep", v: 142000 }, { m: "Oct", v: 145000 }, { m: "Nov", v: 143500 },
  { m: "Dec", v: 148000 }, { m: "Jan", v: 152000 }, { m: "Feb", v: 150000 },
];

const HOLDINGS = [
  { s: "AAPL", n: "Apple Inc.", sh: 50, p: 178.50, g: 12.4 },
  { s: "VTI", n: "Vanguard Total Market", sh: 100, p: 245.20, g: 8.2 },
  { s: "GOOGL", n: "Alphabet", sh: 30, p: 142.80, g: 15.1 },
  { s: "MSFT", n: "Microsoft", sh: 40, p: 415.50, g: 22.8 },
  { s: "BTC", n: "Bitcoin", sh: 0.15, p: 65000, g: 45.2 },
  { s: "ETH", n: "Ethereum", sh: 2, p: 3200, g: 28.5 },
];

const ACCOUNTS = [
  { n: "Fidelity Brokerage", v: 85000, t: "Taxable" },
  { n: "Vanguard 401(k)", v: 45000, t: "Retirement" },
  { n: "Robinhood", v: 15000, t: "Taxable" },
];

type Range = "1M" | "3M" | "6M" | "1Y" | "ALL";

export default function InvestmentsPage() {
  const [range, setRange] = useState<Range>("1Y");
  const total = 150000, gain = 8500, pct = 6;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold" style={{ color: "#000080" }}>Investments</h1>
        <div className="flex gap-2">
          {(["1M", "3M", "6M", "1Y", "ALL"] as Range[]).map((r) => (
            <button key={r} onClick={() => setRange(r)}
              className={`px-3 py-1 text-sm rounded ${range === r ? "bg-[#008080] text-white" : "bg-gray-100"}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-700">Total Portfolio</p>
          <p className="text-2xl font-bold" style={{ color: "#000080" }}>${total.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <p className="text-sm text-green-700">Total Gain</p>
          <p className="text-2xl font-bold text-green-600">+${gain.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
          <p className="text-sm text-purple-700">Return</p>
          <p className="text-2xl font-bold text-purple-600">+{pct}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-4 bg-white rounded-lg border">
          <h2 className="text-lg font-semibold mb-4" style={{ color: "#000080" }}>Allocation</h2>
          <div className="space-y-2">
            {PORTFOLIO.map((p) => (
              <div key={p.name} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                <span className="flex-1 text-sm">{p.name}</span>
                <span className="text-sm font-medium">${p.value.toLocaleString()}</span>
                <span className="text-xs text-gray-500">{Math.round(p.value/total*100)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-white rounded-lg border">
          <h2 className="text-lg font-semibold mb-4" style={{ color: "#000080" }}>Performance</h2>
          <div className="h-40 flex items-end gap-1">
            {PERFORMANCE.map((p, i) => (
              <div key={p.m} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-[#008080] rounded-t" style={{ height: `${(p.v/160000)*100}%` }} />
                <span className="text-xs text-gray-500">{p.m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 bg-white rounded-lg border">
        <h2 className="text-lg font-semibold mb-4" style={{ color: "#000080" }}>Holdings</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Symbol</th>
                <th className="text-left py-2">Name</th>
                <th className="text-right py-2">Shares</th>
                <th className="text-right py-2">Price</th>
                <th className="text-right py-2">Gain</th>
              </tr>
            </thead>
            <tbody>
              {HOLDINGS.map((h) => (
                <tr key={h.s} className="border-b hover:bg-gray-50">
                  <td className="py-2 font-medium" style={{ color: "#008080" }}>{h.s}</td>
                  <td className="py-2">{h.n}</td>
                  <td className="text-right py-2">{h.sh}</td>
                  <td className="text-right py-2">${h.p.toLocaleString()}</td>
                  <td className={`text-right py-2 ${h.g >= 0 ? "text-green-500" : "text-red-500"}`}>
                    +{h.g}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-4 bg-white rounded-lg border">
        <h2 className="text-lg font-semibold mb-4" style={{ color: "#000080" }}>Accounts</h2>
        <div className="grid grid-cols-3 gap-4">
          {ACCOUNTS.map((a) => (
            <div key={a.n} className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">{a.n}</p>
              <p className="text-lg font-semibold" style={{ color: "#000080" }}>${a.v.toLocaleString()}</p>
              <p className="text-xs text-gray-400">{a.t}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
