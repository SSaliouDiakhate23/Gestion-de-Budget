"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { Badge } from "@/components/ui/Badge";
import { TrendingUp, TrendingDown, PiggyBank, Wallet, BarChart3, Settings } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { CATEGORIES } from "@/lib/constants";

const MOCK_TRANSACTIONS = [
  { id: "1", category: "nourriture", amount: 45.50, type: "expense", date: "2025-05-10", description: "Carrefour" },
  { id: "2", category: "salaire", amount: 1500, type: "income", date: "2025-05-01", description: "Salaire mai" },
  { id: "3", category: "transport", amount: 30, type: "expense", date: "2025-05-09", description: "Essence" },
  { id: "4", category: "logement", amount: 700, type: "expense", date: "2025-05-05", description: "Loyer" },
  { id: "5", category: "loisirs", amount: 25, type: "expense", date: "2025-05-08", description: "Cinéma" },
];

export default function DemoPage() {
  const [showAlert, setShowAlert] = useState(true);

  const income = MOCK_TRANSACTIONS.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const expenses = MOCK_TRANSACTIONS.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expenses;
  const savings = Math.max(0, balance);

  const expensesByCategory = MOCK_TRANSACTIONS.filter((t) => t.type === "expense").reduce(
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

  const monthlyBudget = 1000;
  const budgetPercent = (expenses / monthlyBudget) * 100;
  const budgetRemaining = monthlyBudget - expenses;

  return (
    <div className="min-h-screen bg-background">
      {/* Alerte Supabase manquant */}
      {showAlert && (
        <div className="bg-warning/10 border-b border-warning/20 px-6 py-4">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div>
              <p className="font-semibold text-warning">🔧 Mode Démo</p>
              <p className="text-sm text-muted-foreground">
                Supabase non configuré. Configurez <code className="bg-warning/20 px-2 py-1 rounded text-xs">.env.local</code> avec vos credentials pour utiliser l'app réelle.
              </p>
            </div>
            <button
              onClick={() => setShowAlert(false)}
              className="text-warning hover:opacity-70 cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <div className="p-6 space-y-8 max-w-6xl mx-auto">
        {/* En-tête */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Budget Control</h1>
            <p className="text-muted-foreground mt-2">👋 Bienvenue dans la démo (données fictives)</p>
          </div>
          <div className="p-3 bg-primary/10 rounded-lg">
            <Wallet className="w-8 h-8 text-primary" />
          </div>
        </div>

        {/* Cartes de statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card variant="glass">
            <CardContent className="pt-0">
              <p className="text-xs text-muted-foreground mb-2">Solde</p>
              <p className="text-3xl font-bold text-foreground">{formatCurrency(balance)}</p>
              <p className="text-xs text-success mt-1">+5% par rapport au mois dernier</p>
            </CardContent>
          </Card>

          <Card variant="glass">
            <CardContent className="pt-0">
              <p className="text-xs text-muted-foreground mb-2">Revenus</p>
              <p className="text-3xl font-bold text-success">{formatCurrency(income)}</p>
              <Badge variant="success" className="mt-2">Salaire</Badge>
            </CardContent>
          </Card>

          <Card variant="glass">
            <CardContent className="pt-0">
              <p className="text-xs text-muted-foreground mb-2">Dépenses</p>
              <p className="text-3xl font-bold text-danger">{formatCurrency(expenses)}</p>
              <p className="text-xs text-muted-foreground mt-1">{MOCK_TRANSACTIONS.filter((t) => t.type === "expense").length} transactions</p>
            </CardContent>
          </Card>

          <Card variant="glass">
            <CardContent className="pt-0">
              <p className="text-xs text-muted-foreground mb-2">Épargne</p>
              <p className="text-3xl font-bold text-success">{formatCurrency(savings)}</p>
              <p className="text-xs text-success mt-1">🎯 Objectif atteint !</p>
            </CardContent>
          </Card>
        </div>

        {/* Budget et dernières transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Budget */}
          <Card>
            <CardHeader>
              <CardTitle>Budget mensuel</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-foreground font-medium">{formatCurrency(expenses)} dépensé</span>
                <span className="text-muted-foreground">{formatCurrency(monthlyBudget)} budget</span>
              </div>
              <Progress
                value={expenses}
                max={monthlyBudget}
                variant={budgetPercent > 80 ? "danger" : "primary"}
                showLabel
              />
              <div className="text-sm text-muted-foreground">
                {formatCurrency(budgetRemaining)} restant ce mois
              </div>
            </CardContent>
          </Card>

          {/* Épargne */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PiggyBank className="w-5 h-5 text-success" />
                Épargne du mois
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-foreground font-medium">{formatCurrency(savings)} épargné</span>
                <span className="text-muted-foreground">Objectif: 150€</span>
              </div>
              <Progress
                value={Math.min(savings, 150)}
                max={150}
                variant="success"
                showLabel
              />
              <div className="text-sm text-success font-medium">
                ✨ Vous avez atteint votre objectif !
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dépenses par catégorie */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Top dépenses par catégorie
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {expensesByCategory.sort((a, b) => b.amount - a.amount).map((item) => {
                const categoryInfo = CATEGORIES[item.category];
                const percent = (item.amount / expenses) * 100;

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
                      <span className="text-sm font-semibold">{Math.round(percent)}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${percent}%`,
                          backgroundColor: categoryInfo.color,
                        }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{formatCurrency(item.amount)}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Dernières transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Dernières transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {MOCK_TRANSACTIONS.map((transaction) => {
                const categoryInfo = CATEGORIES[transaction.category];

                return (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-hover-bg rounded-lg">
                    <div className="flex items-center gap-3">
                      <div
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: categoryInfo.color + "20" }}
                      >
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: categoryInfo.color }}
                        />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{categoryInfo.label}</p>
                        <p className="text-xs text-muted-foreground">{transaction.description}</p>
                      </div>
                    </div>
                    <p
                      className={`font-semibold ${
                        transaction.type === "income" ? "text-success" : "text-danger"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : "-"}
                      {formatCurrency(transaction.amount)}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* CTA Setup */}
        <Card className="border-primary/50 bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Settings className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-2">Prêt à utiliser l'app réelle ?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Configurez vos credentials Supabase dans <code className="bg-primary/10 px-2 py-1 rounded text-xs">.env.local</code>, puis redémarrez le serveur.
                </p>
                <ol className="text-sm text-muted-foreground space-y-2 ml-4 list-decimal">
                  <li>Créer un compte gratuit sur <a href="https://supabase.com" target="_blank" className="text-primary hover:underline">supabase.com</a></li>
                  <li>Copier <code className="bg-primary/10 px-1 rounded text-xs">NEXT_PUBLIC_SUPABASE_URL</code> et <code className="bg-primary/10 px-1 rounded text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code></li>
                  <li>Éditer le <code className="bg-primary/10 px-1 rounded text-xs">.env.local</code></li>
                  <li>Exécuter le script SQL de <a href="https://github.com/SSaliouDiakhate23/Gestion-de-Budget/blob/main/SETUP.md" target="_blank" className="text-primary hover:underline">SETUP.md</a></li>
                  <li>Redémarrer: <code className="bg-primary/10 px-2 py-1 rounded text-xs">npm run dev</code></li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
