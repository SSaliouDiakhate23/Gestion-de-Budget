"use client";

import { useState, useCallback, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Transaction } from "@/types";

interface UseTransactionsResult {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  addTransaction: (transaction: Omit<Transaction, "id" | "user_id" | "created_at" | "updated_at">) => Promise<void>;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  refetch: () => Promise<void>;
}

export function useTransactions(dateRange?: { start: string; end: string }): UseTransactionsResult {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const supabase = createClient();

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session?.user.id) return;

      let query = supabase
        .from("transactions")
        .select("*")
        .eq("user_id", sessionData.session.user.id)
        .order("date", { ascending: false });

      if (dateRange) {
        query = query
          .gte("date", dateRange.start)
          .lte("date", dateRange.end);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) {
        setError(fetchError.message);
        return;
      }

      setTransactions(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  }, [supabase, dateRange]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const addTransaction = useCallback(
    async (transaction: Omit<Transaction, "id" | "user_id" | "created_at" | "updated_at">) => {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        if (!sessionData.session?.user.id) return;

        const { error: insertError } = await supabase.from("transactions").insert({
          ...transaction,
          user_id: sessionData.session.user.id,
        });

        if (insertError) throw insertError;
        await fetchTransactions();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors de l'ajout");
        throw err;
      }
    },
    [supabase, fetchTransactions]
  );

  const updateTransaction = useCallback(
    async (id: string, transaction: Partial<Transaction>) => {
      try {
        const { error: updateError } = await supabase
          .from("transactions")
          .update(transaction)
          .eq("id", id);

        if (updateError) throw updateError;
        await fetchTransactions();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors de la modification");
        throw err;
      }
    },
    [supabase, fetchTransactions]
  );

  const deleteTransaction = useCallback(
    async (id: string) => {
      try {
        const { error: deleteError } = await supabase
          .from("transactions")
          .delete()
          .eq("id", id);

        if (deleteError) throw deleteError;
        await fetchTransactions();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors de la suppression");
        throw err;
      }
    },
    [supabase, fetchTransactions]
  );

  return {
    transactions,
    loading,
    error,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    refetch: fetchTransactions,
  };
}
