"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { TrendingUp, TrendingDown, PiggyBank, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    balance: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0,
    savings: 0,
  });
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({
    monthly_budget: 500,
    savings_goal: 100,
  });

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const supabase = createClient();
        const { data: sessionData } = await supabase.auth.getSession();

        if (!sessionData.session?.user.id) return;

        // Charger le profil
        const { data: profileData } = await supabase
          .from("profiles")
          .select("*")
          .eq("user_id", sessionData.session.user.id)
          .single();

        if (profileData) {
          setProfile(profileData);
        }

        // Charger les transactions du mois
        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
          .toISOString()
          .split("T")[0];
        const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0)
          .toISOString()
          .split("T")[0];

        const { data: transactions } = await supabase
          .from("transactions")
          .select("*")
          .eq("user_id", sessionData.session.user.id)
          .gte("date", monthStart)
          .lte("date", monthEnd);

        if (transactions) {
          let income = 0;
          let expenses = 0;

          transactions.forEach((t: any) => {
            if (t.type === "income") {
              income += t.amount;
            } else {
              expenses += t.amount;
            }
          });

          setStats({
            balance: income - expenses,
            monthlyIncome: income,
            monthlyExpenses: expenses,
            savings: Math.max(0, income - expenses),
          });
        }

        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const budgetProgress = Math.min((stats.monthlyExpenses / profile.monthly_budget) * 100, 100);
  const budgetRemaining = Math.max(0, profile.monthly_budget - stats.monthlyExpenses);

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-muted-foreground">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tableau de bord</h1>
          <p className="text-muted-foreground mt-1">
            Bienvenue dans votre espace de gestion budgétaire
          </p>
        </div>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card variant="glass">
          <CardContent className="pt-0">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Solde</p>
                <p className="text-2xl font-bold text-foreground">
                  {formatCurrency(stats.balance)}
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Wallet className="w-5 h-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="pt-0">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Revenus</p>
                <p className="text-2xl font-bold text-success">
                  {formatCurrency(stats.monthlyIncome)}
                </p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="pt-0">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Dépenses</p>
                <p className="text-2xl font-bold text-danger">
                  {formatCurrency(stats.monthlyExpenses)}
                </p>
              </div>
              <div className="p-3 bg-danger/10 rounded-lg">
                <TrendingDown className="w-5 h-5 text-danger" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="pt-0">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Épargne</p>
                <p className="text-2xl font-bold text-success">
                  {formatCurrency(stats.savings)}
                </p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <PiggyBank className="w-5 h-5 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Budget et épargne */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Budget mensuel</CardTitle>
            <CardDescription>
              {formatCurrency(stats.monthlyExpenses)} sur {formatCurrency(profile.monthly_budget)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress
              value={stats.monthlyExpenses}
              max={profile.monthly_budget}
              variant={budgetProgress > 80 ? "danger" : budgetProgress > 50 ? "warning" : "primary"}
              showLabel
            />
            <div className="text-sm text-muted-foreground">
              {formatCurrency(budgetRemaining)} restant ce mois
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Objectif d'épargne</CardTitle>
            <CardDescription>
              {formatCurrency(stats.savings)} sur {formatCurrency(profile.savings_goal)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress
              value={Math.min(stats.savings, profile.savings_goal)}
              max={profile.savings_goal}
              variant="success"
              showLabel
            />
            <div className="text-sm text-muted-foreground">
              {stats.savings >= profile.savings_goal
                ? "Objectif d'épargne atteint ! 🎉"
                : `${formatCurrency(profile.savings_goal - stats.savings)} pour atteindre l'objectif`}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action rapide */}
      <Card>
        <CardHeader>
          <CardTitle>Actions rapides</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4 flex-wrap">
          <Button>+ Ajouter une transaction</Button>
          <Button variant="secondary">Consulter les analyses</Button>
          <Button variant="ghost">Gérer le budget</Button>
        </CardContent>
      </Card>
    </div>
  );
}
