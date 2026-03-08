import Papa from "papaparse";
import { Transaction, TransactionCSV } from "@/types";
import { mapCSVCategory } from "./categories";
import { parseCurrencyAmount } from "./format";

/**
 * Parse CSV file and convert to transactions
 */
export async function parseTransactionCSV(file: File): Promise<Transaction[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<TransactionCSV>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const transactions = results.data
            .filter((row) => row.Date && row.Amount)
            .map((row, index) => convertCSVToTransaction(row, index));
          resolve(transactions);
        } catch (error) {
          reject(error);
        }
      },
      error: (error: Error) => {
        reject(error);
      },
    });
  });
}

/**
 * Convert CSV row to Transaction
 */
function convertCSVToTransaction(row: TransactionCSV, index: number): Transaction {
  const amount = parseCurrencyAmount(row.Amount);
  const date = new Date(row.Date);

  // Parse city/state
  const cityState = row["City/State"]?.split("\n").filter((s) => s.trim());
  const city = cityState && cityState.length > 0 ? cityState[0].trim() : undefined;
  const state = cityState && cityState.length > 1 ? cityState[1].trim() : undefined;

  // Extract merchant name from description (usually the first part before location)
  const descParts = row.Description?.split(/\s{2,}/);
  const merchant = descParts && descParts.length > 0 ? descParts[0].trim() : row.Description;

  return {
    id: row.Reference || `temp-${index}`,
    date,
    description: row.Description || "",
    amount,
    category: mapCSVCategory(row.Category || ""),
    merchant,
    address: row.Address || undefined,
    city,
    state,
    zipCode: row["Zip Code"] || undefined,
    country: row.Country || undefined,
    reference: row.Reference || undefined,
    notes: row["Extended Details"] || undefined,
    tags: [],
    accountId: undefined,
    userId: "user-1", // Temporary user ID
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

/**
 * Load transactions from public CSV file (for demo purposes)
 */
export async function loadDummyTransactions(): Promise<Transaction[]> {
  const response = await fetch("/activity_dummy.csv");
  const text = await response.text();

  return new Promise((resolve, reject) => {
    Papa.parse<TransactionCSV>(text, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const transactions = results.data
            .filter((row) => row.Date && row.Amount)
            .map((row, index) => convertCSVToTransaction(row, index));
          resolve(transactions);
        } catch (error) {
          reject(error);
        }
      },
      error: (error: Error) => {
        reject(error);
      },
    });
  });
}
