import { Category } from "@/types";

// Default categories based on the dummy data
export const DEFAULT_CATEGORIES: Omit<
  Category,
  "id" | "userId" | "createdAt" | "updatedAt"
>[] = [
  // Expenses
  {
    name: "Groceries",
    type: "expense",
    color: "#10b981",
    icon: "🛒",
    parentId: undefined,
  },
  {
    name: "Restaurants",
    type: "expense",
    color: "#f59e0b",
    icon: "🍽️",
    parentId: undefined,
  },
  {
    name: "Fast Food",
    type: "expense",
    color: "#fb923c",
    icon: "🍔",
    parentId: undefined,
  },
  {
    name: "Gas & Fuel",
    type: "expense",
    color: "#8b5cf6",
    icon: "⛽",
    parentId: undefined,
  },
  {
    name: "Auto Rental",
    type: "expense",
    color: "#ec4899",
    icon: "🚗",
    parentId: undefined,
  },
  {
    name: "Auto Parts & Supplies",
    type: "expense",
    color: "#6366f1",
    icon: "🔧",
    parentId: undefined,
  },
  {
    name: "Electronics",
    type: "expense",
    color: "#3b82f6",
    icon: "💻",
    parentId: undefined,
  },
  {
    name: "Shopping",
    type: "expense",
    color: "#ef4444",
    icon: "🛍️",
    parentId: undefined,
  },
  {
    name: "Discount Stores",
    type: "expense",
    color: "#22c55e",
    icon: "🏪",
    parentId: undefined,
  },
  {
    name: "Drug Stores",
    type: "expense",
    color: "#14b8a6",
    icon: "💊",
    parentId: undefined,
  },
  {
    name: "Hardware & Equipment",
    type: "expense",
    color: "#f97316",
    icon: "🔨",
    parentId: undefined,
  },
  {
    name: "Subscriptions",
    type: "expense",
    color: "#a855f7",
    icon: "📱",
    parentId: undefined,
  },
  {
    name: "Airlines",
    type: "expense",
    color: "#0ea5e9",
    icon: "✈️",
    parentId: undefined,
  },
  {
    name: "Lodging",
    type: "expense",
    color: "#06b6d4",
    icon: "🏨",
    parentId: undefined,
  },
  {
    name: "Entertainment",
    type: "expense",
    color: "#ec4899",
    icon: "🎬",
    parentId: undefined,
  },
  {
    name: "Fitness",
    type: "expense",
    color: "#f43f5e",
    icon: "💪",
    parentId: undefined,
  },
  {
    name: "Pet Supplies",
    type: "expense",
    color: "#84cc16",
    icon: "🐾",
    parentId: undefined,
  },
  {
    name: "Books",
    type: "expense",
    color: "#78716c",
    icon: "📚",
    parentId: undefined,
  },
  {
    name: "Office Supplies",
    type: "expense",
    color: "#64748b",
    icon: "📎",
    parentId: undefined,
  },
  {
    name: "Sporting Goods",
    type: "expense",
    color: "#059669",
    icon: "⚽",
    parentId: undefined,
  },
  {
    name: "Clothing",
    type: "expense",
    color: "#d946ef",
    icon: "👕",
    parentId: undefined,
  },
  {
    name: "Telecommunications",
    type: "expense",
    color: "#2563eb",
    icon: "📞",
    parentId: undefined,
  },
  {
    name: "Fees & Adjustments",
    type: "expense",
    color: "#dc2626",
    icon: "💳",
    parentId: undefined,
  },
  // Income
  {
    name: "Income",
    type: "income",
    color: "#10b981",
    icon: "💰",
    parentId: undefined,
  },
  {
    name: "Salary",
    type: "income",
    color: "#059669",
    icon: "💵",
    parentId: undefined,
  },
  {
    name: "Refund",
    type: "income",
    color: "#10b981",
    icon: "↩️",
    parentId: undefined,
  },
  // Transfers
  {
    name: "Payment",
    type: "transfer",
    color: "#6b7280",
    icon: "💸",
    parentId: undefined,
  },
  {
    name: "Transfer",
    type: "transfer",
    color: "#9ca3af",
    icon: "🔄",
    parentId: undefined,
  },
  {
    name: "Uncategorized",
    type: "expense",
    color: "#94a3b8",
    icon: "❓",
    parentId: undefined,
  },
];

/**
 * Map CSV category to our category name
 */
export function mapCSVCategory(csvCategory: string): string {
  const mapping: Record<string, string> = {
    "Merchandise & Supplies-Groceries": "Groceries",
    "Restaurant-Restaurant": "Restaurants",
    "Restaurant-Fast Food": "Fast Food",
    "Restaurant-Bar & Café": "Restaurants",
    "Automobile-Gas & Fuel": "Gas & Fuel",
    "Automobile-Auto Rental": "Auto Rental",
    "Automobile-Parts & Supplies": "Auto Parts & Supplies",
    "Merchandise & Supplies-Electronics": "Electronics",
    "Merchandise & Supplies-Internet Purchase": "Shopping",
    "Merchandise & Supplies-Discount Stores": "Discount Stores",
    "Merchandise & Supplies-Drug Stores": "Drug Stores",
    "Merchandise & Supplies-Hardware & Equipment": "Hardware & Equipment",
    "Merchandise & Supplies-Warehouse Clubs": "Shopping",
    "Business Services-Computer Services": "Subscriptions",
    "Travel-Airline": "Airlines",
    "Travel-Lodging": "Lodging",
    "Entertainment-Movie Theaters": "Entertainment",
    "Entertainment-Associations": "Fitness",
    "Merchandise & Supplies-Pet Supplies": "Pet Supplies",
    "Merchandise & Supplies-Bookstores": "Books",
    "Merchandise & Supplies-Office Supplies": "Office Supplies",
    "Merchandise & Supplies-Sporting Goods": "Sporting Goods",
    "Merchandise & Supplies-Clothing": "Clothing",
    "Business Services-Telecommunications": "Telecommunications",
    "Fees & Adjustments-Fees & Adjustments": "Fees & Adjustments",
  };

  return mapping[csvCategory] || "Uncategorized";
}

/**
 * Get category by name
 */
export function getCategoryByName(name: string): Omit<
  Category,
  "id" | "userId" | "createdAt" | "updatedAt"
> | undefined {
  return DEFAULT_CATEGORIES.find((cat) => cat.name === name);
}

/**
 * Get category color
 */
export function getCategoryColor(categoryName: string): string {
  const category = getCategoryByName(categoryName);
  return category?.color || "#94a3b8";
}
