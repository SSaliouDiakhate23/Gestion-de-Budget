"use client";

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";
import { Transaction } from "@/types";
import { CATEGORIES } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

interface ExpensePieChartProps {
  transactions: Transaction[];
}

export function ExpensePieChart({ transactions }: ExpensePieChartProps) {
  const expensesByCategory = transactions
    .filter((t) => t.type === "expense")
    .reduce(
      (acc, t) => {
        const existing = acc.find((item) => item.category === t.category);
        if (existing) {
          existing.value += t.amount;
        } else {
          acc.push({
            category: t.category,
            value: t.amount,
            color: CATEGORIES[t.category].color,
          });
        }
        return acc;
      },
      [] as Array<{ category: string; value: number; color: string }>
    )
    .sort((a, b) => b.value - a.value);

  if (expensesByCategory.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center text-muted-foreground">
        Aucune dépense pour cette période
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={expensesByCategory}
          dataKey="value"
          nameKey="category"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label={(entry) => CATEGORIES[entry.category].label}
        >
          {expensesByCategory.map((entry) => (
            <Cell key={entry.category} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value) => formatCurrency(value as number)}
          contentStyle={{
            backgroundColor: "var(--card-bg)",
            border: "1px solid var(--card-border)",
            borderRadius: "8px",
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
