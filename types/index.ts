export type TransactionType = "income" | "expense";
export type PaymentMethod = "cash" | "card" | "transfer" | "other";

export type Category = "nourriture" | "logement" | "transport" | "abonnements" | "loisirs" | "sante" | "education" | "autres" | "salaire" | "bonus";

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: string;
  description: string;
  payment_method: PaymentMethod;
  tags?: string[];
  created_at: string;
  updated_at: string;
}

export interface Budget {
  id: string;
  user_id: string;
  category: Category;
  monthly_limit: number;
  month: number;
  year: number;
  created_at: string;
  updated_at: string;
}

export interface SavingsGoal {
  id: string;
  user_id: string;
  target_amount: number;
  current_amount: number;
  month: number;
  year: number;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  user_id: string;
  monthly_budget: number;
  savings_goal: number;
  discipline_mode: boolean;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email: string;
  profile?: Profile;
}

export interface DashboardStats {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  savingsAmount: number;
  budgetRemaining: number;
  budgetPercentage: number;
}

export interface MonthlyStats {
  month: string;
  income: number;
  expenses: number;
}

export interface CategoryExpense {
  category: Category;
  amount: number;
  percentage: number;
}
