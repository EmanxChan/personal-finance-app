import Papa from 'papaparse';

export interface Transaction {
  date: string;
  description: string;
  amount: number;
  category: string;
  merchant: string;
}

export async function loadTransactions(): Promise<Transaction[]> {
  return new Promise((resolve, reject) => {
    Papa.parse('/data/transactions.csv', {
      download: true,
      header: true,
      complete: (results) => {
        const transactions = results.data
          .filter((row: any) => row.Date && row.Amount) // Filter empty lines
          .map((row: any) => ({
            date: row.Date,
            description: row.Description,
            // CSV usually has positive numbers for expenses on statements, 
            // but for our app: Expense = negative, Income = positive.
            // We need to infer context or just use raw.
            // For now, assuming simple raw usage.
            amount: parseFloat(row.Amount),
            category: row.Category || 'Uncategorized',
            merchant: row['Appears On Your Statement As'] || row.Description
          }));
        resolve(transactions);
      },
      error: (error: Error) => reject(error)
    });
  });
}

export function calculateStats(transactions: Transaction[]) {
  const totalSpent = transactions.reduce((acc, t) => acc + t.amount, 0);
  // Mocking "last month" comparison for % change since we just have one CSV
  const percentChange = -4.2; 
  
  return {
    netWorth: 142893.00, // Hardcoded for now as CSV is just activity
    totalSpent,
    percentChange
  };
}
