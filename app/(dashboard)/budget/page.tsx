"use client";

import { useState, useMemo } from "react";
import { useTransactions } from "@/hooks/useTransactions";
import { useBudgets } from "@/hooks/useBudgets";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { CATEGORIES, EXPENSE_CATEGORIES } from "@/lib/constants";
import { formatCurrency, getMonthYear } from "@/lib/utils";
import { AlertCircle } from "lucide-react";

export default function BudgetPage() {
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [newLimit, setNewLimit] = useState("");

  const { month, year } = getMonthYear();
  const monthStart = new Date(year, month - 1, 1).toISOString().split("T")[0];
  const monthEnd = new Date(year, month, 0).toISOString().split("T")[0];

  const { transactions, loading } = useTransactions({
    start: monthStart,
    end: monthEnd,
  });
  const { budgets, setBudget } = useBudgets();

  const categoryExpenses = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    return EXPENSE_CATEGORIES.map((category) => {
      const spent = expenses
        .filter((t) => t.category === category)
        .reduce((sum, t) => sum + t.amount, 0);
      const budget = budgets.find((b) => b.category === category)?.monthly_limit || 100;
      const percentage = (spent / budget) * 100;
      const isOverBudget = spent > budget;

      return {
        category,
        spent,
        budget,
        remaining: Math.max(0, budget - spent),
        percentage: Math.min(percentage, 100),
        isOverBudget,
      };
    });
  }, [transactions, budgets]);

  const handleSaveBudget = async (category: string) => {
    const limit = parseFloat(newLimit);
    if (limit > 0) {
      await setBudget(category, limit);
      setEditingCategory(null);
      setNewLimit("");
    }
  };

  const totalBudget = categoryExpenses.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = categoryExpenses.reduce((sum, c) => sum + c.spent, 0);
  const totalRemaining = totalBudget - totalSpent;

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-muted-foreground">Chargement des budgets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Budget</h1>
        <p className="text-muted-foreground mt-1">Gérez votre budget par catégorie</p>
      </div>

      {/* Résumé global */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Budget total</p>
            <p className="text-2xl font-bold">{formatCurrency(totalBudget)}</p>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Dépensé</p>
            <p className={`text-2xl font-bold ${totalSpent > totalBudget ? "text-danger" : "text-danger"}`}>
              {formatCurrency(totalSpent)}
            </p>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Restant</p>
            <p className={`text-2xl font-bold ${totalRemaining >= 0 ? "text-success" : "text-danger"}`}>
              {formatCurrency(totalRemaining)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alerte si dépassement global */}
      {totalSpent > totalBudget && (
        <Card className="border-danger/50 bg-danger/5">
          <CardContent className="pt-6 flex gap-3">
            <AlertCircle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-danger">Budget dépassé</p>
              <p className="text-sm text-muted-foreground">
                Vous avez dépassé votre budget global de {formatCurrency(totalSpent - totalBudget)}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Budgets par catégorie */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Budgets par catégorie</h2>
        <div className="grid grid-cols-1 gap-4">
          {categoryExpenses.map((item) => {
            const categoryInfo = CATEGORIES[item.category];
            const variant = item.isOverBudget ? "danger" : item.percentage > 80 ? "warning" : "primary";

            return (
              <Card key={item.category} className={item.isOverBudget ? "border-danger/50 bg-danger/5" : ""}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className="p-2.5 rounded-lg"
                        style={{ backgroundColor: categoryInfo.color + "20" }}
                      >
                        <div
                          className="w-5 h-5 rounded"
                          style={{ backgroundColor: categoryInfo.color }}
                        />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{categoryInfo.label}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(item.spent)} / {formatCurrency(item.budget)}
                        </p>
                      </div>
                    </div>

                    {editingCategory === item.category ? (
                      <div className="flex gap-2 w-32">
                        <Input
                          type="number"
                          value={newLimit}
                          onChange={(e) => setNewLimit(e.target.value)}
                          placeholder="Montant"
                          className="text-sm"
                        />
                        <Button
                          size="sm"
                          onClick={() => handleSaveBudget(item.category)}
                        >
                          OK
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setEditingCategory(item.category);
                          setNewLimit(item.budget.toString());
                        }}
                      >
                        Éditer
                      </Button>
                    )}
                  </div>

                  <Progress
                    value={item.spent}
                    max={item.budget}
                    variant={variant}
                    showLabel
                  />

                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-muted-foreground">
                      {item.isOverBudget ? (
                        <Badge variant="danger">Dépassé</Badge>
                      ) : item.percentage > 80 ? (
                        <Badge variant="warning">Attention</Badge>
                      ) : (
                        <Badge variant="success">OK</Badge>
                      )}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                      {item.remaining >= 0
                        ? `${formatCurrency(item.remaining)} restant`
                        : `${formatCurrency(-item.remaining)} de trop`}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
