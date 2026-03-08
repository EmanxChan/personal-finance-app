"use client";

import { Card, Button } from "@/components/ui";

export default function AccountsPage() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Accounts</h1>
        <p className="text-muted-foreground mt-1">
          Manage your financial accounts
        </p>
      </div>

      <Card>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏦</div>
          <h2 className="text-xl font-semibold mb-2">Account Management Coming Soon</h2>
          <p className="text-muted-foreground mb-6">
            Connect your bank accounts and track balances
          </p>
          <Button variant="primary">Add Account</Button>
        </div>
      </Card>
    </div>
  );
}
