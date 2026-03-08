"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { Transaction } from "@/lib/data";

// Mock transaction data - in real app would come from lib/data.ts
const MOCK_TRANSACTIONS: Transaction[] = [
  { date: "2026-03-01", description: "Netflix Subscription", amount: -15.99, category: "R-Streaming", merchant: "Netflix" },
  { date: "2026-03-01", description: "Spotify Premium", amount: -10.99, category: "R-Streaming", merchant: "Spotify" },
  { date: "2026-03-01", description: "iCloud Storage", amount: -2.99, category: "R-Subscription", merchant: "Apple" },
  { date: "2026-03-01", description: "Adobe Creative Cloud", amount: -54.99, category: "R-Subscription", merchant: "Adobe" },
  { date: "2026-03-01", description: "Rent Payment", amount: -2200.00, category: "R-Housing", merchant: "Lincoln Property" },
  { date: "2026-03-01", description: "Electric Bill", amount: -145.00, category: "R-Utilities", merchant: "Seattle City Light" },
  { date: "2026-03-01", description: "Internet", amount: -79.99, category: "R-Utilities", merchant: "Comcast" },
  { date: "2026-03-01", description: "Water Bill", amount: -45.00, category: "R-Utilities", merchant: "Seattle Public Utilities" },
  { date: "2026-03-01", description: "Car Insurance", amount: -125.00, category: "R-Insurance", merchant: "State Farm" },
  { date: "2026-03-01", description: "Health Insurance", amount: -350.00, category: "R-Insurance", merchant: "Blue Cross" },
  { date: "2026-03-01", description: "Gym Membership", amount: -49.99, category: "R-Fitness", merchant: "Equinox" },
  { date: "2026-03-01", description: "ChatGPT Plus", amount: -20.00, category: "R-Subscription", merchant: "OpenAI" },
  { date: "2026-02-01", description: "Netflix Subscription", amount: -15.99, category: "R-Streaming", merchant: "Netflix" },
  { date: "2026-02-01", description: "Spotify Premium", amount: -10.99, category: "R-Streaming", merchant: "Spotify" },
  { date: "2026-02-01", description: "Rent Payment", amount: -2200.00, category: "R-Housing", merchant: "Lincoln Property" },
  { date: "2026-02-01", description: "Electric Bill", amount: -132.00, category: "R-Utilities", merchant: "Seattle City Light" },
  { date: "2026-01-01", description: "Netflix Subscription", amount: -15.99, category: "R-Streaming", merchant: "Netflix" },
  { date: "2026-01-01", description: "Spotify Premium", amount: -10.99, category: "R-Streaming", merchant: "Spotify" },
  { date: "2026-01-01", description: "Rent Payment", amount: -2200.00, category: "R-Housing", merchant: "Lincoln Property" },
];

// Group recurring transactions by category
const CATEGORY_GROUPS: Record<string, { label: string; icon: string }> = {
  "R-Streaming": { label: "Streaming", icon: "📺" },
  "R-Subscription": { label: "Subscriptions", icon: "🔄" },
  "R-Housing": { label: "Housing", icon: "🏠" },
  "R-Utilities": { label: "Utilities", icon: "💡" },
  "R-Insurance": { label: "Insurance", icon: "🛡️" },
  "R-Fitness": { label: "Fitness", icon: "💪" },
};

export default function RecurringPage() {
  const recurringTransactions = useMemo(() => {
    // Filter for transactions with "R-" prefix (recurring)
    return MOCK_TRANSACTIONS.filter((t) => t.category.startsWith("R-"));
  }, []);

  const groupedByCategory = useMemo(() => {
    const groups: Record<string, { transactions: Transaction[]; total: number }> = {};
    
    recurringTransactions.forEach((t) => {
      if (!groups[t.category]) {
        groups[t.category] = { transactions: [], total: 0 };
      }
      groups[t.category].transactions.push(t);
      groups[t.category].total += Math.abs(t.amount);
    });
    
    return groups;
  }, [recurringTransactions]);

  const totalMonthly = useMemo(() => {
    return Object.values(groupedByCategory).reduce((sum, g) => sum + g.total, 0);
  }, [groupedByCategory]);

  const subscriptionCount = recurringTransactions.length;
  const largestExpense = Math.max(...recurringTransactions.map((t) => Math.abs(t.amount)));

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold" style={{ color: "#000080" }}>Recurring</h1>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-gray-500">Monthly Total</p>
            <p className="text-2xl font-bold" style={{ color: "#008080" }}>
              ${totalMonthly.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-gray-500">Active Subscriptions</p>
            <p className="text-2xl font-bold" style={{ color: "#000080" }}>{subscriptionCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-gray-500">Largest</p>
            <p className="text-2xl font-bold text-red-500">-${largestExpense.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      {/* Category Groups */}
      <div className="space-y-4">
        {Object.entries(groupedByCategory).map(([category, data]) => {
          const info = CATEGORY_GROUPS[category] || { label: category.replace("R-", ""), icon: "📋" };
          return (
            <Card key={category}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <span>{info.icon}</span>
                  <span>{info.label}</span>
                  <span className="ml-auto font-bold" style={{ color: "#008080" }}>
                    ${data.total.toLocaleString()}/mo
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {data.transactions.slice(0, 5).map((t, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b last:border-0">
                      <span className="text-sm">{t.merchant || t.description}</span>
                      <span className="text-sm font-medium">${Math.abs(t.amount).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* All Transactions List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">All Recurring Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {recurringTransactions.slice(0, 15).map((t, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b last:border-0">
                <div>
                  <p className="font-medium">{t.merchant || t.description}</p>
                  <p className="text-xs text-gray-500">{t.category.replace("R-", "")}</p>
                </div>
                <span className="font-medium" style={{ color: "#008080" }}>
                  -${Math.abs(t.amount).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
