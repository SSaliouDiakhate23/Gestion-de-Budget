"use client";

import { useMemo } from "react";
import { useTransactions } from "@/hooks/useTransactions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ExpensePieChart } from "@/components/charts/ExpensePieChart";
import { CATEGORIES } from "@/lib/constants";
import { formatCurrency, getMonthYear } from "@/lib/utils";

export default function AnalyticsPage() {
  const { month, year } = getMonthYear();
  const monthStart = new Date(year, month - 1, 1).toISOString().split("T")[0];
  const monthEnd = new Date(year, month, 0).toISOString().split("T")[0];

  const { transactions, loading } = useTransactions({
    start: monthStart,
    end: monthEnd,
  });

  const stats = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    const income = transactions.filter((t) => t.type === "income");

    const totalIncome = income.reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);

    const expensesByCategory = expenses.reduce(
      (acc, t) => {
        const existing = acc.find((item) => item.category === t.category);
        if (existing) {
          existing.amount += t.amount;
        } else {
          acc.push({ category: t.category, amount: t.amount });
        }
        return acc;
      },
      [] as Array<{ category: string; amount: number }>
    );

    const topCategories = expensesByCategory.sort((a, b) => b.amount - a.amount).slice(0, 3);

    const avgDailyExpense = expenses.length > 0 ? totalExpenses / 30 : 0;

    return {
      totalIncome,
      totalExpenses,
      expensesByCategory,
      topCategories,
      avgDailyExpense,
      transactionCount: transactions.length,
    };
  }, [transactions]);

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-muted-foreground">Chargement des analyses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground mt-1">Analyses financières du mois</p>
      </div>

      {/* Stats principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Revenus</p>
            <p className="text-2xl font-bold text-success">{formatCurrency(stats.totalIncome)}</p>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Dépenses</p>
            <p className="text-2xl font-bold text-danger">{formatCurrency(stats.totalExpenses)}</p>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Moyenne quotidienne</p>
            <p className="text-2xl font-bold">{formatCurrency(stats.avgDailyExpense)}</p>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Transactions</p>
            <p className="text-2xl font-bold">{stats.transactionCount}</p>
          </CardContent>
        </Card>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Dépenses par catégorie</CardTitle>
          </CardHeader>
          <CardContent>
            <ExpensePieChart transactions={transactions} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top 3 Catégories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {stats.topCategories.length > 0 ? (
              stats.topCategories.map((item, idx) => {
                const categoryInfo = CATEGORIES[item.category];
                const percentage = (item.amount / stats.totalExpenses) * 100;

                return (
                  <div key={item.category}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: categoryInfo.color }}
                        />
                        <span className="text-sm font-medium">{categoryInfo.label}</span>
                      </div>
                      <span className="text-sm font-semibold">{percentage.toFixed(1)}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: categoryInfo.color,
                        }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{formatCurrency(item.amount)}</p>
                  </div>
                );
              })
            ) : (
              <p className="text-muted-foreground">Aucune dépense</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
