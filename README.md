# Budget Control 💰

Une application web moderne et complète de **gestion de budget personnel** et suivi des dépenses, conçue pour les étudiants et personnes avec budget limité.

## 🎯 Fonctionnalités

### 📊 Tableau de Bord
- 📈 Statistiques en temps réel (solde, revenus, dépenses, épargne)
- 💾 Cartes de synthèse avec glassmorphism
- 🎨 Design fintech moderne style Revolut
- 🌓 Thème dark/light

### 💳 Gestion des Transactions
- ➕ Ajouter/modifier/supprimer transactions
- 🏷️ Catégories prédéfinies (nourriture, logement, transport, etc.)
- 🔍 Filtrage et recherche en temps réel
- 📥 Export CSV pour analyse externe
- 💰 Montants avec 2 décimales

### 💰 Système de Budget
- 📍 Budget global mensuel configurable
- 🎯 Budget par catégorie avec alertes
- 🚨 Alertes visuelles si dépassement (>80%, >100%)
- 📊 Barre de progression pour chaque catégorie
- ✏️ Modification facile des limites

### 📈 Analytics & Graphiques
- 🥧 Pie chart des dépenses par catégorie
- 📊 Top 3 catégories de dépenses
- 📉 Statistiques mensuelles détaillées
- 💡 Insights financiers

### 💾 Épargne Motivante
- 🎯 Objectif d'épargne mensuel
- 📊 Visualisation de la progression
- 🎉 Messages de félicitation si objectif atteint
- 💡 Conseils d'épargne

## 🚀 Installation Rapide

### Prérequis
- Node.js 18+ et npm
- Compte Supabase gratuit

### 1️⃣ Clone & Installation

```bash
git clone https://github.com/SSaliouDiakhate23/Gestion-de-Budget.git
cd Gestion-de-Budget
npm install
```

### 2️⃣ Configurer Supabase

1. Créer un compte sur [supabase.com](https://supabase.com)
2. Créer un nouveau projet
3. Copier `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3️⃣ Variables d'environnement

```bash
cp .env.local.example .env.local
```

Remplir les variables :
```
NEXT_PUBLIC_SUPABASE_URL=votre_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_clé_anon
```

### 4️⃣ Créer les tables SQL

Aller dans SQL Editor de Supabase et exécuter le script complet de [SETUP.md](SETUP.md).

### 5️⃣ Démarrer l'app

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) 🎉

## 📁 Structure du Projet

```
├── app/
│   ├── (auth)/              # Pages d'authentification
│   ├── (dashboard)/         # Pages protégées avec layout
│   ├── globals.css
│   └── layout.tsx
│
├── components/
│   ├── ui/                  # Boutons, cartes, inputs
│   ├── layout/              # Sidebar, TopBar, Theme
│   ├── transactions/        # Formulaire & Liste
│   └── charts/              # Graphiques Recharts
│
├── hooks/
│   ├── useTransactions.ts   # CRUD transactions
│   └── useBudgets.ts        # Gestion budgets
│
├── lib/
│   ├── supabase/            # Clients Supabase
│   ├── utils.ts             # Formatage, dates
│   └── constants.ts         # Catégories, couleurs
│
├── store/
│   └── useAppStore.ts       # State Zustand (thème, modales)
│
└── types/
    └── index.ts             # Types TypeScript
```

## 🛠️ Stack Technique

- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Typage statique
- **TailwindCSS** - Styling CSS
- **Supabase** - Backend & Auth (PostgreSQL)
- **Zustand** - State management
- **Recharts** - Graphiques
- **Lucide React** - Icons SVG

## 🎨 Design System

**Font** : IBM Plex Sans (Google Fonts)

**Couleurs** :
- Primary: `#3B82F6` (blue)
- Success: `#10B981` (emerald)
- Danger: `#EF4444` (red)
- Warning: `#F59E0B` (amber)

**Modes** :
- ✅ Dark mode OLED
- ✅ Light mode clean
- ✅ Smooth transitions

## 📱 Responsive Design

- ✅ Mobile (375px)
- ✅ Tablet (768px)  
- ✅ Desktop (1024px+)
- ✅ Touch-friendly

## 🔐 Sécurité

- Supabase Auth avec email + mot de passe
- Row Level Security (RLS) sur toutes les tables
- Sessions sécurisées
- Données isolées par utilisateur

## 📊 Modèle de Données

### Tables Supabase
- `profiles` - Profils utilisateurs
- `transactions` - Toutes les transactions
- `budgets` - Budgets mensuels par catégorie
- `categories` - Catégories prédéfinies
- `savings_goals` - Objectifs d'épargne

Voir [SETUP.md](SETUP.md) pour les migrations SQL complètes.

## 🚀 Déploiement

### Vercel
```bash
vercel deploy
```

### Build Production
```bash
npm run build
npm start
```

## 📝 Fonctionnalités À Venir

- [ ] Import CSV de transactions bancaires
- [ ] Graphiques comparatifs mois à mois
- [ ] Notifications push
- [ ] Budget partagé famille
- [ ] Export PDF de rapports
- [ ] API bancaires (Open Banking)
- [ ] App mobile (React Native)

## 🤝 Contribution

Les contributions sont bienvenues ! N'hésitez pas à ouvrir des issues ou pull requests.

## 📄 Licence

MIT - Libre d'utilisation

---

**Prenez le contrôle de vos finances dès maintenant ! 💪**
