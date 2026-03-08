"use client";

import { Card, Button } from "@/components/ui";

export default function BudgetsPage() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Budgets</h1>
        <p className="text-muted-foreground mt-1">
          Set and track your spending budgets
        </p>
      </div>

      <Card>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎯</div>
          <h2 className="text-xl font-semibold mb-2">Budget Management Coming Soon</h2>
          <p className="text-muted-foreground mb-6">
            Create budgets for different categories and track your progress
          </p>
          <Button variant="primary">Create Your First Budget</Button>
        </div>
      </Card>
    </div>
  );
}
