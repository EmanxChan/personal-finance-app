"use client";

import { useState, useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

const PORTFOLIO_DATA = [
  { name: "Stocks", value: 90000, color: "#008080" },
  { name: "Bonds", value: 30000, color: "#000080" },
  { name: "Crypto", value: 15000, color: "#FFD700" },
  { name: "Cash", value: 15000, color: "#30D158" },
];

const PERFORMANCE_DATA = [
  { month: "Feb", value: 142000 },
  { month: "Mar", value: 145000 },
  { month: "Apr", value: 143500 },
  { month: "May", value: 148000 },
  { month: "Jun", value: 152000 },
  { month: "Jul", value: 149000 },
  { month: "Aug", value: 151500 },
  { month: "Sep", value: 154000 },
  { month: "Oct", value: 152500 },
  { month: "Nov", value: 156000 },
  { month: "Dec", value: 158000 },
  { month: "Jan", value: 155000 },
  { month: "Feb", value: 150000 },
];

const HOLDINGS = [
  { symbol: "AAPL", name: "Apple Inc.", shares: 50, price: 178.50, value: 8925, gain: 12.4 },
  { symbol: "VTI", name: "Vanguard Total Stock Market", shares: 100, price: 245.20, value: 24520, gain: 8.2 },
  { symbol: "GOOGL", name: "Alphabet Inc.", shares: 30, price: 142.80, value: 4284, gain: 15.1 },
  { symbol: "MSFT", name: "Microsoft Corp", shares: 40, price: 415.50, value: 16620, gain: 22.8 },
  { symbol: "BTC", name: "Bitcoin", shares: 0.15, price: 65000, value: 9750, gain: 45.2 },
  { symbol: "ETH", name: "Ethereum", shares: 2, price: 3200, value: 6400, gain: 28.5 },
  { symbol: "BND", name: "Vanguard Total Bond Market", shares: 200, price: 72.50, value: 14500, gain: 2.1 },
];

const ACCOUNTS = [
  { name: "Fidelity Brokerage", value: 85000, type: "Taxable" },
  { name: "Vanguard 401(k)", value: 45000, type: "Retirement" },
  { name: "Robinhood", value: 15000, type: "Taxable" },
  { name: "Coinbase", value: 5000, type: "Crypto" },
];

type TimeRange = "1M" | "3M" | "6M" | "1Y" | "YTD" | "ALL";

export default function InvestmentsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("1Y");

  const totalValue = 150000;
  const totalGain = 8500;
  const percentReturn = ((totalGain / (totalValue - totalGain)) * 100).toFixed(1);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold" style={{ color: "#000080" }}>Investments</h1>
        <div className="flex gap-2">
          {(["1M", "3M", "6M", "1Y", "YTD", "ALL"] as TimeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 text-sm rounded ${
                timeRange === range
                  ? "bg-[#008080] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-gray-500">Total Portfolio</p>
            <p className="text-2xl font-bold" style={{ color: "#000080" }}>
              ${totalValue.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-gray-500">Total Gain/Loss</p>
            <p className={`text-2xl font-bold ${totalGain >= 0 ? "text-green-500" : "text-red-500"}`}>
              {totalGain >= 0 ? "+" : ""}${totalGain.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-gray-500">Return</p>
            <p className={`text-2xl font-bold ${Number(percentReturn) >= 0 ? "text-green-500" : "text-red-500"}`}>
              {Number(percentReturn) >= 0 ? "+" : ""}{percentReturn}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portfolio Allocation */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Portfolio Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={PORTFOLIO_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {PORTFOLIO_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={PERFORMANCE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#008080"
                  strokeWidth={2}
                  dot={{ fill: "#008080" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Holdings Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Holdings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Symbol</th>
                  <th className="text-left py-2">Name</th>
                  <th className="text-right py-2">Shares</th>
                  <th className="text-right py-2">Price</th>
                  <th className="text-right py-2">Value</th>
                  <th className="text-right py-2">Gain</th>
                </tr>
              </thead>
              <tbody>
                {HOLDINGS.map((holding) => (
                  <tr key={holding.symbol} className="border-b hover:bg-gray-50">
                    <td className="py-2 font-medium" style={{ color: "#008080" }}>{holding.symbol}</td>
                    <td className="py-2">{holding.name}</td>
                    <td className="text-right py-2">{holding.shares}</td>
                    <td className="text-right py-2">${holding.price.toLocaleString()}</td>
                    <td className="text-right py-2 font-medium">${holding.value.toLocaleString()}</td>
                    <td className={`text-right py-2 ${holding.gain >= 0 ? "text-green-500" : "text-red-500"}`}>
                      {holding.gain >= 0 ? "+" : ""}{holding.gain}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Accounts */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Accounts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ACCOUNTS.map((account) => (
              <div key={account.name} className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">{account.name}</p>
                <p className="text-lg font-semibold" style={{ color: "#000080" }}>
                  ${account.value.toLocaleString()}
                </p>
                <p className="text-xs text-gray-400">{account.type}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
