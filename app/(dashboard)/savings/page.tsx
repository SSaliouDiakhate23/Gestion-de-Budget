"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { Input } from "@/components/ui/Input";
import { PiggyBank, TrendingUp } from "lucide-react";
import { formatCurrency, getMonthYear } from "@/lib/utils";

export default function SavingsPage() {
  const [profile, setProfile] = useState({ savings_goal: 100, monthly_budget: 500 });
  const [savings, setSavings] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [newGoal, setNewGoal] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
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
          setNewGoal(profileData.savings_goal.toString());
        }

        // Calculer l'épargne du mois
        const { month, year } = getMonthYear();
        const monthStart = new Date(year, month - 1, 1).toISOString().split("T")[0];
        const monthEnd = new Date(year, month, 0).toISOString().split("T")[0];

        const { data: transactions } = await supabase
          .from("transactions")
          .select("*")
          .eq("user_id", sessionData.session.user.id)
          .gte("date", monthStart)
          .lte("date", monthEnd);

        if (transactions) {
          const income = transactions
            .filter((t: any) => t.type === "income")
            .reduce((sum, t: any) => sum + t.amount, 0);
          const expenses = transactions
            .filter((t: any) => t.type === "expense")
            .reduce((sum, t: any) => sum + t.amount, 0);

          setSavings(Math.max(0, income - expenses));
        }

        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleUpdateGoal = async () => {
    const supabase = createClient();
    const { data: sessionData } = await supabase.auth.getSession();

    if (sessionData.session?.user.id) {
      await supabase
        .from("profiles")
        .update({ savings_goal: parseFloat(newGoal) })
        .eq("user_id", sessionData.session.user.id);

      setProfile({ ...profile, savings_goal: parseFloat(newGoal) });
      setEditMode(false);
    }
  };

  const percentage = (savings / profile.savings_goal) * 100;
  const achieved = savings >= profile.savings_goal;

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-muted-foreground">Chargement de l'épargne...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Épargne</h1>
        <p className="text-muted-foreground mt-1">Suivez votre progression d'épargne</p>
      </div>

      {/* Objectif principal */}
      <Card className="border-success/50 bg-success/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <PiggyBank className="w-6 h-6 text-success" />
              Objectif d'épargne mensuel
            </CardTitle>
            {!editMode && <Button size="sm" variant="ghost" onClick={() => setEditMode(true)}>Modifier</Button>}
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {editMode ? (
            <div className="flex gap-2">
              <Input
                type="number"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Montant"
              />
              <Button onClick={handleUpdateGoal}>Valider</Button>
              <Button variant="ghost" onClick={() => setEditMode(false)}>Annuler</Button>
            </div>
          ) : (
            <div>
              <div className="flex justify-between items-baseline mb-4">
                <p className="text-4xl font-bold text-success">{formatCurrency(savings)}</p>
                <p className="text-muted-foreground">sur {formatCurrency(profile.savings_goal)}</p>
              </div>

              <Progress
                value={Math.min(savings, profile.savings_goal)}
                max={profile.savings_goal}
                variant="success"
                showLabel
              />

              <div className="mt-4 p-4 bg-success/10 rounded-lg">
                {achieved ? (
                  <p className="text-success font-medium">🎉 Objectif d'épargne atteint !</p>
                ) : (
                  <p className="text-muted-foreground">
                    {formatCurrency(profile.savings_goal - savings)} pour atteindre l'objectif
                  </p>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Taux d'épargne</p>
            <p className="text-2xl font-bold text-success">{Math.round(percentage)}%</p>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Épargné ce mois</p>
            <p className="text-2xl font-bold">{formatCurrency(savings)}</p>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Épargne quotidienne moyenne</p>
            <p className="text-2xl font-bold">{formatCurrency(savings / 30)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Conseils */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Conseils d'épargne
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            💡 Pour améliorer votre épargne, essayez de réduire les dépenses superflues et d'augmenter vos revenus.
          </p>
          <p className="text-sm text-muted-foreground">
            📊 Consultez la page Analytics pour identifier les catégories où vous pouvez économiser le plus.
          </p>
          <p className="text-sm text-muted-foreground">
            🎯 Fixez-vous un objectif réaliste et augmentez-le progressivement chaque mois.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
