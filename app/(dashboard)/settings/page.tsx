"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { AlertCircle, Lock } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function SettingsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState({
    monthly_budget: 500,
    savings_goal: 100,
    discipline_mode: false,
  });
  const [user, setUser] = useState({ email: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const supabase = createClient();
        const { data: sessionData } = await supabase.auth.getSession();

        if (!sessionData.session?.user.id) return;

        setUser({ email: sessionData.session.user.email || "" });

        const { data: profileData } = await supabase
          .from("profiles")
          .select("*")
          .eq("user_id", sessionData.session.user.id)
          .single();

        if (profileData) {
          setProfile(profileData);
        }

        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleSaveProfile = async () => {
    setSaving(true);
    setMessage("");

    try {
      const supabase = createClient();
      const { data: sessionData } = await supabase.auth.getSession();

      if (sessionData.session?.user.id) {
        await supabase
          .from("profiles")
          .update({
            monthly_budget: profile.monthly_budget,
            savings_goal: profile.savings_goal,
            discipline_mode: profile.discipline_mode,
          })
          .eq("user_id", sessionData.session.user.id);

        setMessage("Paramètres sauvegardés avec succès ✓");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      setMessage("Erreur lors de la sauvegarde");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-muted-foreground">Chargement des paramètres...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-2xl">
      {/* En-tête */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Paramètres</h1>
        <p className="text-muted-foreground mt-1">Configurez votre profil et vos préférences</p>
      </div>

      {/* Message de succès */}
      {message && (
        <div className={`p-3 rounded-md ${message.includes("succès") ? "bg-success/10 text-success" : "bg-danger/10 text-danger"}`}>
          {message}
        </div>
      )}

      {/* Compte */}
      <Card>
        <CardHeader>
          <CardTitle>Compte</CardTitle>
          <CardDescription>Informations de votre compte</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <Input value={user.email} disabled className="bg-hover-bg cursor-not-allowed" />
          </div>
          <div className="p-4 bg-primary/5 border border-primary/20 rounded-md flex gap-3">
            <Lock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-primary">Sécurité</p>
              <p className="text-muted-foreground">Pour changer votre mot de passe, utilisez la fonction "Mot de passe oublié"</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration budgétaire */}
      <Card>
        <CardHeader>
          <CardTitle>Configuration budgétaire</CardTitle>
          <CardDescription>Définissez vos limites et objectifs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Budget mensuel</label>
            <Input
              type="number"
              value={profile.monthly_budget}
              onChange={(e) =>
                setProfile({ ...profile, monthly_budget: parseFloat(e.target.value) })
              }
              placeholder="500"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Montant total à dépenser par mois
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Objectif d'épargne mensuel</label>
            <Input
              type="number"
              value={profile.savings_goal}
              onChange={(e) =>
                setProfile({ ...profile, savings_goal: parseFloat(e.target.value) })
              }
              placeholder="100"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Montant à économiser par mois
            </p>
          </div>

          <div className="flex items-center gap-3 p-4 bg-warning/5 border border-warning/20 rounded-md">
            <input
              type="checkbox"
              id="discipline"
              checked={profile.discipline_mode}
              onChange={(e) =>
                setProfile({ ...profile, discipline_mode: e.target.checked })
              }
              className="w-4 h-4 cursor-pointer"
            />
            <label htmlFor="discipline" className="cursor-pointer">
              <p className="font-medium text-foreground">Mode discipline activé</p>
              <p className="text-xs text-muted-foreground">
                Alertes immédiates sur les dépenses excessives
              </p>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            onClick={handleSaveProfile}
            isLoading={saving}
            className="w-full"
          >
            Enregistrer les modifications
          </Button>
          <Button
            onClick={handleLogout}
            variant="danger"
            className="w-full"
          >
            Se déconnecter
          </Button>
        </CardContent>
      </Card>

      {/* Danger zone */}
      <Card className="border-danger/50 bg-danger/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-danger">
            <AlertCircle className="w-5 h-5" />
            Zone de danger
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Supprimer votre compte est une action irréversible. Toutes vos données seront supprimées.
          </p>
          <Button variant="danger" disabled className="opacity-50 cursor-not-allowed">
            Supprimer le compte
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
