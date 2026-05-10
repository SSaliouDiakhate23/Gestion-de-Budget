"use client";

import { Transaction } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CATEGORIES } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Trash2 } from "lucide-react";

interface TransactionListProps {
  transactions: Transaction[];
  onDelete?: (id: string) => void;
  isDeleting?: boolean;
}

export function TransactionList({ transactions, onDelete, isDeleting = false }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <Card className="text-center py-12">
        <p className="text-muted-foreground">Aucune transaction pour le moment</p>
      </Card>
    );
  }

  return (
    <div className="space-y-2">
      {transactions.map((transaction) => {
        const categoryInfo = CATEGORIES[transaction.category];

        return (
          <Card
            key={transaction.id}
            variant="minimal"
            className="p-4 border border-card-border rounded-lg hover:bg-hover-bg transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: categoryInfo.color + "20" }}
                >
                  <div
                    className="w-5 h-5 rounded"
                    style={{ backgroundColor: categoryInfo.color }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {categoryInfo.label}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {transaction.description || formatDate(transaction.date)}
                  </p>
                </div>
              </div>

              <div className="text-right flex items-center gap-3">
                <div>
                  <p
                    className={`font-semibold ${
                      transaction.type === "income" ? "text-success" : "text-danger"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </p>
                  <Badge variant={transaction.type === "income" ? "success" : "danger"} className="text-xs mt-1">
                    {transaction.type === "income" ? "Revenu" : "Dépense"}
                  </Badge>
                </div>

                {onDelete && (
                  <button
                    onClick={() => onDelete(transaction.id)}
                    disabled={isDeleting}
                    className="p-2 hover:bg-danger/10 text-danger rounded transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
