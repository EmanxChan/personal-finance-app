// Transaction Types
export interface Transaction {
  id: string;
  date: Date;
  description: string;
  amount: number;
  category: string;
  merchant?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  reference?: string;
  notes?: string;
  tags?: string[];
  accountId?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionCSV {
  Date: string;
  Description: string;
  Amount: string;
  "Extended Details": string;
  "Appears On Your Statement As": string;
  Address: string;
  "City/State": string;
  "Zip Code": string;
  Country: string;
  Reference: string;
  Category: string;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  type: "expense" | "income" | "transfer";
  color: string;
  icon?: string;
  parentId?: string;
  userId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Budget Types
export interface Budget {
  id: string;
  name: string;
  amount: number;
  spent: number;
  categoryId: string;
  category?: Category;
  period: "weekly" | "monthly" | "yearly";
  startDate: Date;
  endDate: Date;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Account Types
export interface Account {
  id: string;
  name: string;
  type: "checking" | "savings" | "credit" | "investment" | "cash" | "other";
  balance: number;
  currency: string;
  institution?: string;
  lastSynced?: Date;
  isManual: boolean;
  plaidItemId?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

// User Types
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Analytics Types
export interface SpendingByCategory {
  category: string;
  amount: number;
  percentage: number;
  count: number;
}

export interface SpendingTrend {
  date: string;
  amount: number;
  income: number;
  expenses: number;
}

export interface DashboardStats {
  totalIncome: number;
  totalExpenses: number;
  netAmount: number;
  transactionCount: number;
  budgetUtilization: number;
}

// Filter Types
export interface TransactionFilters {
  startDate?: Date;
  endDate?: Date;
  categories?: string[];
  minAmount?: number;
  maxAmount?: number;
  searchQuery?: string;
  accountIds?: string[];
}
