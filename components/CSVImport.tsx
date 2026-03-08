"use client";

import { useState } from "react";
import { Button, Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { parseTransactionCSV } from "@/lib/utils/csv-parser";
import { Transaction } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils/format";

interface CSVImportProps {
  onImport?: (transactions: Transaction[]) => void;
}

export function CSVImport({ onImport }: CSVImportProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<Transaction[]>([]);
  const [error, setError] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview([]);
      setError("");
    }
  };

  const handlePreview = async () => {
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      const transactions = await parseTransactionCSV(file);
      setPreview(transactions.slice(0, 10)); // Show first 10 for preview
    } catch (err) {
      setError("Failed to parse CSV file. Please check the format.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      const transactions = await parseTransactionCSV(file);
      if (onImport) {
        onImport(transactions);
      }
      // Reset form
      setFile(null);
      setPreview([]);
    } catch (err) {
      setError("Failed to import transactions. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload CSV File</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Select CSV file
              </label>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="block w-full text-sm text-foreground file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 cursor-pointer"
              />
              <p className="mt-2 text-xs text-muted-foreground">
                Upload a CSV file with your transaction data. Expected format: Date, Description, Amount, Category, etc.
              </p>
            </div>

            {error && (
              <div className="p-4 bg-danger/10 border border-danger rounded-lg">
                <p className="text-sm text-danger">{error}</p>
              </div>
            )}

            <div className="flex gap-2">
              <Button
                onClick={handlePreview}
                disabled={!file || loading}
                variant="outline"
              >
                {loading ? "Processing..." : "Preview"}
              </Button>
              {preview.length > 0 && (
                <Button
                  onClick={handleImport}
                  disabled={!file || loading}
                  variant="primary"
                >
                  Import {preview.length > 10 ? `All` : preview.length} Transactions
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {preview.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Preview (First 10 transactions)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left py-2 px-3 font-medium">Date</th>
                    <th className="text-left py-2 px-3 font-medium">Description</th>
                    <th className="text-left py-2 px-3 font-medium">Category</th>
                    <th className="text-right py-2 px-3 font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {preview.map((transaction, index) => (
                    <tr key={index} className="border-b border-border last:border-0">
                      <td className="py-2 px-3">{formatDate(transaction.date)}</td>
                      <td className="py-2 px-3 truncate max-w-xs">
                        {transaction.merchant || transaction.description}
                      </td>
                      <td className="py-2 px-3">{transaction.category}</td>
                      <td
                        className={`py-2 px-3 text-right font-medium ${
                          transaction.amount < 0 ? "text-success" : "text-danger"
                        }`}
                      >
                        {transaction.amount < 0 ? "+" : "-"}
                        {formatCurrency(Math.abs(transaction.amount))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
