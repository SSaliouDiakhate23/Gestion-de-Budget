import { Category } from "@/types";

export const CATEGORIES: Record<Category, { label: string; icon: string; color: string }> = {
  nourriture: {
    label: "Nourriture",
    icon: "Utensils",
    color: "#EF4444",
  },
  logement: {
    label: "Logement",
    icon: "Home",
    color: "#F59E0B",
  },
  transport: {
    label: "Transport",
    icon: "Car",
    color: "#3B82F6",
  },
  abonnements: {
    label: "Abonnements",
    icon: "CreditCard",
    color: "#8B5CF6",
  },
  loisirs: {
    label: "Loisirs",
    icon: "Smile",
    color: "#EC4899",
  },
  sante: {
    label: "Santé",
    icon: "Heart",
    color: "#10B981",
  },
  education: {
    label: "Éducation",
    icon: "BookOpen",
    color: "#6366F1",
  },
  autres: {
    label: "Autres",
    icon: "MoreHorizontal",
    color: "#6B7280",
  },
  salaire: {
    label: "Salaire",
    icon: "Briefcase",
    color: "#10B981",
  },
  bonus: {
    label: "Bonus",
    icon: "Gift",
    color: "#F59E0B",
  },
};

export const EXPENSE_CATEGORIES = [
  "nourriture",
  "logement",
  "transport",
  "abonnements",
  "loisirs",
  "sante",
  "education",
  "autres",
] as const;

export const INCOME_CATEGORIES = ["salaire", "bonus", "autres"] as const;

export const PAYMENT_METHODS = [
  { value: "cash", label: "Espèces" },
  { value: "card", label: "Carte bancaire" },
  { value: "transfer", label: "Virement" },
  { value: "other", label: "Autre" },
];

export const COLORS = {
  primary: "#3B82F6",
  accent: "#6366F1",
  success: "#10B981",
  danger: "#EF4444",
  warning: "#F59E0B",
  muted: "#6B7280",
};

export const MONTHS = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];
