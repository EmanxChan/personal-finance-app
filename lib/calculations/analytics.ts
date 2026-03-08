import { Transaction, SpendingByCategory, SpendingTrend, DashboardStats } from "@/types";
import { startOfMonth, endOfMonth, eachDayOfInterval, format, isWithinInterval } from "date-fns";

/**
 * Calculate spending by category
 */
export function calculateSpendingByCategory(
  transactions: Transaction[]
): SpendingByCategory[] {
  const categoryMap = new Map<string, { amount: number; count: number }>();

  // Only include expenses (positive amounts)
  const expenses = transactions.filter((t) => t.amount > 0);
  const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);

  expenses.forEach((transaction) => {
    const existing = categoryMap.get(transaction.category) || { amount: 0, count: 0 };
    categoryMap.set(transaction.category, {
      amount: existing.amount + transaction.amount,
      count: existing.count + 1,
    });
  });

  return Array.from(categoryMap.entries())
    .map(([category, data]) => ({
      category,
      amount: data.amount,
      percentage: totalExpenses > 0 ? (data.amount / totalExpenses) * 100 : 0,
      count: data.count,
    }))
    .sort((a, b) => b.amount - a.amount);
}

/**
 * Calculate daily spending trends
 */
export function calculateSpendingTrends(
  transactions: Transaction[],
  startDate: Date,
  endDate: Date
): SpendingTrend[] {
  const days = eachDayOfInterval({ start: startDate, end: endDate });

  return days.map((day) => {
    const dayStart = new Date(day.setHours(0, 0, 0, 0));
    const dayEnd = new Date(day.setHours(23, 59, 59, 999));

    const dayTransactions = transactions.filter((t) =>
      isWithinInterval(t.date, { start: dayStart, end: dayEnd })
    );

    const expenses = dayTransactions
      .filter((t) => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0);

    const income = dayTransactions
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    return {
      date: format(day, "yyyy-MM-dd"),
      amount: expenses - income,
      income,
      expenses,
    };
  });
}

/**
 * Calculate dashboard statistics
 */
export function calculateDashboardStats(
  transactions: Transaction[],
  currentMonth?: Date
): DashboardStats {
  const month = currentMonth || new Date();
  const monthStart = startOfMonth(month);
  const monthEnd = endOfMonth(month);

  const monthTransactions = transactions.filter((t) =>
    isWithinInterval(t.date, { start: monthStart, end: monthEnd })
  );

  const totalExpenses = monthTransactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalIncome = monthTransactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return {
    totalIncome,
    totalExpenses,
    netAmount: totalIncome - totalExpenses,
    transactionCount: monthTransactions.length,
    budgetUtilization: 0, // TODO: Calculate based on budgets
  };
}

/**
 * Get top merchants by spending
 */
export function getTopMerchants(
  transactions: Transaction[],
  limit: number = 10
): Array<{ merchant: string; amount: number; count: number }> {
  const merchantMap = new Map<string, { amount: number; count: number }>();

  transactions
    .filter((t) => t.amount > 0 && t.merchant)
    .forEach((transaction) => {
      const merchant = transaction.merchant!;
      const existing = merchantMap.get(merchant) || { amount: 0, count: 0 };
      merchantMap.set(merchant, {
        amount: existing.amount + transaction.amount,
        count: existing.count + 1,
      });
    });

  return Array.from(merchantMap.entries())
    .map(([merchant, data]) => ({
      merchant,
      amount: data.amount,
      count: data.count,
    }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
}

/**
 * Calculate average daily spending
 */
export function calculateAverageDailySpending(transactions: Transaction[]): number {
  if (transactions.length === 0) return 0;

  const expenses = transactions.filter((t) => t.amount > 0);
  if (expenses.length === 0) return 0;

  const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
  const dates = expenses.map((t) => t.date.getTime());
  const daysDiff = Math.max(
    1,
    Math.ceil((Math.max(...dates) - Math.min(...dates)) / (1000 * 60 * 60 * 24))
  );

  return totalExpenses / daysDiff;
}
