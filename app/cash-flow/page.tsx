"use client";

import { useState, useMemo } from "react";
import {
  startOfWeek,
  startOfMonth,
  startOfYear,
  endOfWeek,
  endOfMonth,
  endOfYear,
  subDays,
  subMonths,
  format,
  isWithinInterval,
  parseISO,
} from "date-fns";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { formatCurrency } from "@/lib/utils/format";
import { Transaction } from "@/lib/data";

type TimeFilter = "thisWeek" | "thisMonth" | "last30" | "thisYear" | "custom";

const COLORS = {
  income: "#30D158",
  expense: "#FF453A",
  navy: "#000080",
  teal: "#008080",
  gold: "#FFD700",
};

const CATEGORY_COLORS = [
  "#008080",
  "#000080",
  "#FFD700",
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#96CEB4",
  "#FFEAA7",
  "#DDA0DD",
  "#98D8C8",
];

interface CashFlowPageProps {
  transactions: Transaction[];
}

export default function CashFlowPage({ transactions }: CashFlowPageProps) {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("thisMonth");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");

  const filteredTransactions = useMemo(() => {
    const now = new Date();
    let start: Date;
    let end: Date;

    switch (timeFilter) {
      case "thisWeek":
        start = startOfWeek(now, { weekStartsOn: 1 });
        end = endOfWeek(now, { weekStartsOn: 1 });
        break;
      case "thisMonth":
        start = startOfMonth(now);
        end = endOfMonth(now);
        break;
      case "last30":
        start = subDays(now, 30);
        end = now;
        break;
      case "thisYear":
        start = startOfYear(now);
        end = endOfYear(now);
        break;
      case "custom":
        if (!customStart || !customEnd) return transactions;
        start = parseISO(customStart);
        end = parseISO(customEnd);
        break;
      default:
        start = startOfMonth(now);
        end = endOfMonth(now);
    }

    return transactions.filter((t) => {
      const date = parseISO(t.date);
      return isWithinInterval(date, { start, end });
    });
  }, [transactions, timeFilter, customStart, customEnd]);

  const metrics = useMemo(() => {
    const income = filteredTransactions
      .filter((t) => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = filteredTransactions
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    return {
      totalIncome: income,
      totalExpenses: expenses,
      netCashFlow: income - expenses,
    };
  }, [filteredTransactions]);

  const incomeVsExpenses = useMemo(() => {
    const income = metrics.totalIncome;
    const expenses = metrics.totalExpenses;
    return [
      { name: "Income", amount: income, fill: COLORS.income },
      { name: "Expenses", amount: expenses, fill: COLORS.expense },
    ];
  }, [metrics]);

  const spendingByCategory = useMemo(() => {
    const categoryMap = new Map<string, number>();
    filteredTransactions
      .filter((t) => t.amount < 0)
      .forEach((t) => {
        const current = categoryMap.get(t.category) || 0;
        categoryMap.set(t.category, current + Math.abs(t.amount));
      });
    return Array.from(categoryMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  const monthlyTrend = useMemo(() => {
    const monthMap = new Map<string, { income: number; expenses: number }>();
    filteredTransactions.forEach((t) => {
      const monthKey = format(parseISO(t.date), "MMM yyyy");
      const current = monthMap.get(monthKey) || { income: 0, expenses: 0 };
      if (t.amount > 0) {
        current.income += t.amount;
      } else {
        current.expenses += Math.abs(t.amount);
      }
      monthMap.set(monthKey, current);
    });
    return Array.from(monthMap.entries()).map(([month, data]) => ({
      month,
      income: data.income,
      expenses: data.expenses,
      net: data.income - data.expenses,
    }));
  }, [filteredTransactions]);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">Cash Flow</h1>
        <p className="text-[var(--text-secondary)] mt-1">
          Track your income, expenses, and financial trends
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { value: "thisWeek", label: "This Week" },
          { value: "thisMonth", label: "This Month" },
          { value: "last30", label: "Last 30 Days" },
          { value: "thisYear", label: "This Year" },
          { value: "custom", label: "Custom" },
        ].map((filter) => (
          <button
            key={filter.value}
            onClick={() => setTimeFilter(filter.value as TimeFilter)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              timeFilter === filter.value
                ? "bg-[var(--color-brand)] text-white"
                : "bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)]"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {timeFilter === "custom" && (
        <div className="mb-6 flex gap-4 items-center">
          <input
            type="date"
            value={customStart}
            onChange={(e) => setCustomStart(e.target.value)}
            className="px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
          />
          <span className="text-[var(--text-secondary)]">to</span>
          <input
            type="date"
            value={customEnd}
            onChange={(e) => setCustomEnd(e.target.value)}
            className="px-3 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="bg-gradient-to-br from-[var(--color-income)]/20 to-transparent">
          <CardContent className="pt-6">
            <p className="text-sm text-[var(--text-secondary)] mb-1">Total Income</p>
            <p className="text-2xl font-bold text-[var(--color-income)]">
              {formatCurrency(metrics.totalIncome)}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-[var(--color-expense)]/20 to-transparent">
          <CardContent className="pt-6">
            <p className="text-sm text-[var(--text-secondary)] mb-1">Total Expenses</p>
            <p className="text-2xl font-bold text-[var(--color-expense)]">
              {formatCurrency(metrics.totalExpenses)}
            </p>
          </CardContent>
        </Card>
        <Card
          className={`bg-gradient-to-br ${
            metrics.netCashFlow >= 0
              ? "from-[var(--color-income)]/20 to-transparent"
              : "from-[var(--color-expense)]/20 to-transparent"
          }`}
        >
          <CardContent className="pt-6">
            <p className="text-sm text-[var(--text-secondary)] mb-1">Net Cash Flow</p>
            <p
              className={`text-2xl font-bold ${
                metrics.netCashFlow >= 0 ? "text-[var(--color-income)]" : "text-[var(--color-expense)]"
              }`}
            >
              {formatCurrency(metrics.netCashFlow)}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Income vs Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={incomeVsExpenses} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" stroke="var(--text-secondary)" tickFormatter={(v) => `$${v}`} />
                <YAxis type="category" dataKey="name" stroke="var(--text-secondary)" width={80} />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: "var(--bg-card)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="amount" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Spending by Category</CardTitle>
          </CardHeader>
          <CardContent>
            {spendingByCategory.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={spendingByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {spendingByCategory.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: "var(--bg-card)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-[var(--text-secondary)]">
                No expense data for this period
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Trend</CardTitle>
        </CardHeader>
        <CardContent>
          {monthlyTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: "var(--bg-card)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke={COLORS.income}
                  strokeWidth={2}
                  dot={{ fill: COLORS.income }}
                  name="Income"
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke={COLORS.expense}
                  strokeWidth={2}
                  dot={{ fill: COLORS.expense }}
                  name="Expenses"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-[var(--text-secondary)]">
              No data for this period
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
