"use client";

import { Card } from "@/components/ui";

export default function InsightsPage() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Insights</h1>
        <p className="text-muted-foreground mt-1">
          Analyze your spending patterns and trends
        </p>
      </div>

      <Card>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📈</div>
          <h2 className="text-xl font-semibold mb-2">Advanced Insights Coming Soon</h2>
          <p className="text-muted-foreground">
            Get detailed analytics about your financial habits
          </p>
        </div>
      </Card>
    </div>
  );
}
