"use client";

import { useState, useCallback, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Budget } from "@/types";

interface UseBudgetsResult {
  budgets: Budget[];
  loading: boolean;
  error: string | null;
  setBudget: (category: string, limit: number) => Promise<void>;
  deleteBudget: (id: string) => Promise<void>;
  refetch: () => Promise<void>;
}

export function useBudgets(): UseBudgetsResult {
  const [budgets, setBudgetsList] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const supabase = createClient();

  const fetchBudgets = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session?.user.id) return;

      const now = new Date();
      const { data, error: fetchError } = await supabase
        .from("budgets")
        .select("*")
        .eq("user_id", sessionData.session.user.id)
        .eq("month", now.getMonth() + 1)
        .eq("year", now.getFullYear());

      if (fetchError) {
        setError(fetchError.message);
        return;
      }

      setBudgetsList(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchBudgets();
  }, [fetchBudgets]);

  const setBudget = useCallback(
    async (category: string, limit: number) => {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        if (!sessionData.session?.user.id) return;

        const now = new Date();
        const existingBudget = budgets.find((b) => b.category === category);

        if (existingBudget) {
          const { error: updateError } = await supabase
            .from("budgets")
            .update({ monthly_limit: limit })
            .eq("id", existingBudget.id);

          if (updateError) throw updateError;
        } else {
          const { error: insertError } = await supabase.from("budgets").insert({
            user_id: sessionData.session.user.id,
            category,
            monthly_limit: limit,
            month: now.getMonth() + 1,
            year: now.getFullYear(),
          });

          if (insertError) throw insertError;
        }

        await fetchBudgets();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors de la modification");
        throw err;
      }
    },
    [supabase, budgets, fetchBudgets]
  );

  const deleteBudget = useCallback(
    async (id: string) => {
      try {
        const { error: deleteError } = await supabase
          .from("budgets")
          .delete()
          .eq("id", id);

        if (deleteError) throw deleteError;
        await fetchBudgets();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors de la suppression");
        throw err;
      }
    },
    [supabase, fetchBudgets]
  );

  return {
    budgets,
    loading,
    error,
    setBudget,
    deleteBudget,
    refetch: fetchBudgets,
  };
}
