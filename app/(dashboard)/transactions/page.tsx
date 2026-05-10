"use client";

import { useState, useMemo } from "react";
import { useTransactions } from "@/hooks/useTransactions";
import { TransactionForm } from "@/components/transactions/TransactionForm";
import { TransactionList } from "@/components/transactions/TransactionList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Plus, Download } from "lucide-react";
import { formatCurrency, getMonthYear } from "@/lib/utils";

export default function TransactionsPage() {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all");

  const { month, year } = getMonthYear();
  const monthStart = new Date(year, month - 1, 1).toISOString().split("T")[0];
  const monthEnd = new Date(year, month, 0).toISOString().split("T")[0];

  const { transactions, loading, addTransaction, deleteTransaction } = useTransactions({
    start: monthStart,
    end: monthEnd,
  });

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch =
        t.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === "all" || t.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [transactions, searchTerm, filterType]);

  const stats = useMemo(() => {
    const income = filtered.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
    const expenses = filtered.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
    return { income, expenses, balance: income - expenses };
  }, [filtered]);

  const handleExport = () => {
    const csv = [
      ["Date", "Catégorie", "Type", "Montant", "Méthode", "Description"],
      ...filtered.map((t) => [
        t.date,
        t.category,
        t.type,
        t.amount.toString(),
        t.payment_method,
        t.description || "",
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transactions-${month}-${year}.csv`;
    a.click();
  };

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
          <p className="text-muted-foreground mt-1">Gérez vos transactions mensuelles</p>
        </div>
        <Button onClick={() => setShowForm(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Nouvelle transaction
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Revenus</p>
            <p className="text-2xl font-bold text-success">{formatCurrency(stats.income)}</p>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Dépenses</p>
            <p className="text-2xl font-bold text-danger">{formatCurrency(stats.expenses)}</p>
          </CardContent>
        </Card>
        <Card variant="glass">
          <CardContent className="pt-0">
            <p className="text-xs text-muted-foreground mb-1">Solde</p>
            <p className={`text-2xl font-bold ${stats.balance >= 0 ? "text-success" : "text-danger"}`}>
              {formatCurrency(stats.balance)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filtres */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <div className="flex gap-2">
              <button
                onClick={() => setFilterType("all")}
                className={`px-4 py-2 rounded-md transition-colors cursor-pointer ${
                  filterType === "all"
                    ? "bg-primary text-white"
                    : "bg-hover-bg text-muted-foreground hover:text-foreground"
                }`}
              >
                Tous
              </button>
              <button
                onClick={() => setFilterType("income")}
                className={`px-4 py-2 rounded-md transition-colors cursor-pointer ${
                  filterType === "income"
                    ? "bg-success text-white"
                    : "bg-hover-bg text-muted-foreground hover:text-foreground"
                }`}
              >
                Revenus
              </button>
              <button
                onClick={() => setFilterType("expense")}
                className={`px-4 py-2 rounded-md transition-colors cursor-pointer ${
                  filterType === "expense"
                    ? "bg-danger text-white"
                    : "bg-hover-bg text-muted-foreground hover:text-foreground"
                }`}
              >
                Dépenses
              </button>
            </div>
            <Button variant="ghost" onClick={handleExport} className="gap-2">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Liste */}
      {loading ? (
        <Card className="text-center py-12">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-muted-foreground">Chargement des transactions...</p>
        </Card>
      ) : (
        <TransactionList transactions={filtered} onDelete={deleteTransaction} />
      )}

      {/* Formulaire modal */}
      {showForm && (
        <TransactionForm
          onSubmit={addTransaction}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
