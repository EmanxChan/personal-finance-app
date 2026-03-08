"use client";

import { useState } from "react";
import { CSVImport } from "@/components/CSVImport";
import { Transaction } from "@/types";
import { Card } from "@/components/ui";

export default function ImportPage() {
  const [importedCount, setImportedCount] = useState(0);

  const handleImport = (transactions: Transaction[]) => {
    // In a real app, this would save to Supabase
    setImportedCount(transactions.length);

    // Show success message for 3 seconds
    setTimeout(() => {
      setImportedCount(0);
    }, 3000);
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Import Transactions</h1>
        <p className="text-muted-foreground mt-1">
          Upload a CSV file to import your transaction history
        </p>
      </div>

      {importedCount > 0 && (
        <Card className="mb-6 bg-success/10 border-success">
          <div className="p-4">
            <p className="text-success font-medium">
              ✓ Successfully imported {importedCount} transactions!
            </p>
          </div>
        </Card>
      )}

      <CSVImport onImport={handleImport} />

      <Card className="mt-6">
        <div className="p-6">
          <h3 className="font-semibold mb-3">CSV Format Requirements</h3>
          <div className="text-sm text-muted-foreground space-y-2">
            <p>Your CSV file should include the following columns:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><strong>Date</strong> - Transaction date (MM/DD/YYYY)</li>
              <li><strong>Description</strong> - Transaction description</li>
              <li><strong>Amount</strong> - Transaction amount (positive for expenses, negative for income)</li>
              <li><strong>Category</strong> - Transaction category (optional)</li>
              <li><strong>Address, City/State, Zip Code</strong> - Location info (optional)</li>
            </ul>
            <p className="mt-4">
              <strong>Example:</strong> You can use your credit card or bank statement CSV export
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
