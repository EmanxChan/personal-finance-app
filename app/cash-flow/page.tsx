"use client";

import { useState } from "react";

// Mock data - in real app would come from stores/transactions
const MOCK_TRANSACTIONS = [
  { date: "2026-03-01", description: "Whole Foods", amount: -125.50, category: "Groceries" },
  { date: "2026-03-01", description: "Netflix", amount: -15.99, category: "R-Streaming" },
  { date: "2026-03-02", description: "Salary", amount: 5000, category: "Income" },
  { date: "2026-02-28", description: "Electric Bill", amount: -145.00, category: "R-Utilities" },
  { date: "2026-02-27", description: "Trader Joe's", amount: -89.32, category: "Groceries" },
  { date: "2026-02-26", description: "Rent", amount: -2200, category: "R-Housing" },
  { date: "2026-02-25", description: "Spotify", amount: -10.99, category: "R-Streaming" },
  { date: "2026-02-24", description: "Gas", amount: -45.00, category: "Transportation" },
  { date: "2026-02-23", description: "Restaurant", amount: -75.50, category: "Dining" },
  { date: "2026-02-22", description: "Internet", amount: -79.99, category: "R-Utilities" },
  { date: "2026-02-21", description: "Salary", amount: 5000, category: "Income" },
  { date: "2026-02-20", description: "Car Insurance", amount: -125.00, category: "R-Insurance" },
];

type TimeFilter = "week" | "month" | "30days" | "year";

export default function CashFlowPage() {
  const [filter, setFilter] = useState<TimeFilter>("month");

  const totalIncome = 10000;
  const totalExpenses = 3638.27;
  const netCashFlow = totalIncome - totalExpenses;

  const categories = [
    { name: "Housing", value: 2200, color: "#008080" },
    { name: "Utilities", value: 225, color: "#000080" },
    { name: "Groceries", value: 215, color: "#FFD700" },
    { name: "Streaming", value: 27, color: "#FF6B6B" },
    { name: "Insurance", value: 125, color: "#4ECDC4" },
    { name: "Dining", value: 75.50, color: "#45B7D1" },
    { name: "Transportation", value: 45, color: "#96CEB4" },
  ];

  const monthlyData = [
    { month: "Sep", income: 9500, expenses: 3200 },
    { month: "Oct", income: 10000, expenses: 3500 },
    { month: "Nov", income: 10000, expenses: 3800 },
    { month: "Dec", income: 10500, expenses: 4200 },
    { month: "Jan", income: 10000, expenses: 3400 },
    { month: "Feb", income: 10000, expenses: 3638 },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold" style={{ color: "#000080" }}>Cash Flow</h1>
        <div className="flex gap-2">
          {(["week", "month", "30days", "year"] as TimeFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-sm rounded ${
                filter === f ? "bg-[#008080] text-white" : "bg-gray-100"
              }`}
            >
              {f === "30days" ? "30 Days" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <p className="text-sm text-green-700">Income</p>
          <p className="text-2xl font-bold text-green-600">${totalIncome.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-red-50 rounded-lg border border-red-200">
          <p className="text-sm text-red-700">Expenses</p>
          <p className="text-2xl font-bold text-red-600">-${totalExpenses.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-700">Net Cash Flow</p>
          <p className="text-2xl font-bold" style={{ color: netCashFlow > 0 ? "#008080" : "#FF453A" }}>
            {netCashFlow > 0 ? "+" : ""}${netCashFlow.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="p-4 bg-white rounded-lg border">
        <h2 className="text-lg font-semibold mb-4" style={{ color: "#000080" }}>Monthly Trend</h2>
        <div className="h-48 flex items-end justify-between gap-2">
          {monthlyData.map((m) => (
            <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex gap-1 h-32">
                <div
                  className="flex-1 bg-green-400 rounded-t"
                  style={{ height: `${(m.income / 12000) * 100}%` }}
                />
                <div
                  className="flex-1 bg-red-400 rounded-t"
                  style={{ height: `${(m.expenses / 12000) * 100}%` }}
                />
              </div>
              <span className="text-xs text-gray-500">{m.month}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-4 justify-center">
          <span className="text-sm"><span className="inline-block w-3 h-3 bg-green-400 rounded mr-1" />Income</span>
          <span className="text-sm"><span className="inline-block w-3 h-3 bg-red-400 rounded mr-1" />Expenses</span>
        </div>
      </div>

      {/* Categories */}
      <div className="p-4 bg-white rounded-lg border">
        <h2 className="text-lg font-semibold mb-4" style={{ color: "#000080" }}>Spending by Category</h2>
        <div className="space-y-2">
          {categories.map((cat) => (
            <div key={cat.name} className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
              <span className="flex-1 text-sm">{cat.name}</span>
              <span className="text-sm font-medium">${cat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
