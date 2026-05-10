"use client";

import { useState } from "react";
import { Transaction, TransactionType, Category } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { CATEGORIES, EXPENSE_CATEGORIES, INCOME_CATEGORIES, PAYMENT_METHODS } from "@/lib/constants";
import { X } from "lucide-react";

interface TransactionFormProps {
  onSubmit: (data: Omit<Transaction, "id" | "user_id" | "created_at" | "updated_at">) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

export function TransactionForm({ onSubmit, onClose, isLoading = false }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>("expense");
  const [formData, setFormData] = useState({
    amount: "",
    category: (type === "expense" ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]) as Category,
    date: new Date().toISOString().split("T")[0],
    description: "",
    payment_method: "card",
  });
  const [error, setError] = useState("");

  const categories = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    const defaultCategory = newType === "expense" ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0];
    setFormData((prev) => ({ ...prev, category: defaultCategory }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      setError("Veuillez entrer un montant valide");
      return;
    }

    try {
      await onSubmit({
        amount: parseFloat(formData.amount),
        type,
        category: formData.category,
        date: formData.date,
        description: formData.description || "",
        payment_method: formData.payment_method,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'ajout");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end md:items-center justify-center z-50">
      <Card className="w-full md:w-96 rounded-t-2xl md:rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Ajouter une transaction</CardTitle>
          <button onClick={onClose} className="cursor-pointer p-1 hover:bg-hover-bg rounded">
            <X className="w-5 h-5" />
          </button>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-danger/10 border border-danger/20 text-danger text-sm rounded-md">
                {error}
              </div>
            )}

            {/* Type */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleTypeChange("expense")}
                className={`flex-1 py-2 px-3 rounded-md font-medium transition-colors cursor-pointer ${
                  type === "expense"
                    ? "bg-danger/10 text-danger"
                    : "bg-hover-bg text-muted-foreground hover:text-foreground"
                }`}
              >
                Dépense
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange("income")}
                className={`flex-1 py-2 px-3 rounded-md font-medium transition-colors cursor-pointer ${
                  type === "income"
                    ? "bg-success/10 text-success"
                    : "bg-hover-bg text-muted-foreground hover:text-foreground"
                }`}
              >
                Revenu
              </button>
            </div>

            {/* Amount */}
            <Input
              label="Montant (€)"
              type="number"
              step="0.01"
              placeholder="0.00"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Catégorie</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-input-bg border border-input-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORIES[cat].label}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <Input
              label="Date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            {/* Payment Method */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Méthode de paiement</label>
              <select
                name="payment_method"
                value={formData.payment_method}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-input-bg border border-input-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              >
                {PAYMENT_METHODS.map((method) => (
                  <option key={method.value} value={method.value}>
                    {method.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <Input
              label="Description"
              type="text"
              placeholder="Détails optionnels..."
              name="description"
              value={formData.description}
              onChange={handleChange}
            />

            {/* Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={onClose}
                className="flex-1"
              >
                Annuler
              </Button>
              <Button
                type="submit"
                isLoading={isLoading}
                className="flex-1"
              >
                Ajouter
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
