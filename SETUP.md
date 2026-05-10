# Budget Control - Guide d'Installation

## 🚀 Mise en place initiale

### 1. Cloner et installer

```bash
git clone https://github.com/SSaliouDiakhate23/Gestion-de-Budget.git
cd Gestion-de-Budget
npm install
```

### 2. Configurer Supabase

1. Créer un compte sur [supabase.com](https://supabase.com)
2. Créer un nouveau projet
3. Aller à Project Settings → API
4. Copier :
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Créer les tables dans Supabase

#### Via l'interface Supabase SQL Editor :

```sql
-- Activer les extensions
create extension if not exists "uuid-ossp";

-- Table des profils utilisateur
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade unique not null,
  monthly_budget numeric default 500,
  savings_goal numeric default 100,
  discipline_mode boolean default false,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

-- Table des catégories
create table public.categories (
  id text primary key,
  name text not null,
  type text not null,
  icon text not null,
  color text not null
);

-- Table des transactions
create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  amount numeric not null,
  type text not null,
  category text references public.categories(id) not null,
  date timestamp not null,
  description text,
  payment_method text default 'card',
  tags text[] default '{}',
  created_at timestamp default now(),
  updated_at timestamp default now()
);

-- Table des budgets
create table public.budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  category text references public.categories(id) not null,
  monthly_limit numeric not null,
  month integer not null,
  year integer not null,
  created_at timestamp default now(),
  updated_at timestamp default now(),
  unique(user_id, category, month, year)
);

-- Table des objectifs d'épargne
create table public.savings_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  target_amount numeric not null,
  current_amount numeric default 0,
  month integer not null,
  year integer not null,
  created_at timestamp default now(),
  updated_at timestamp default now(),
  unique(user_id, month, year)
);

-- Activer RLS
alter table public.profiles enable row level security;
alter table public.transactions enable row level security;
alter table public.budgets enable row level security;
alter table public.savings_goals enable row level security;

-- Policies pour profiles
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = user_id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = user_id);

-- Policies pour transactions
create policy "Users can view their own transactions"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "Users can create transactions"
  on public.transactions for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own transactions"
  on public.transactions for update
  using (auth.uid() = user_id);

create policy "Users can delete their own transactions"
  on public.transactions for delete
  using (auth.uid() = user_id);

-- Policies pour budgets
create policy "Users can view their own budgets"
  on public.budgets for select
  using (auth.uid() = user_id);

create policy "Users can manage their own budgets"
  on public.budgets for all
  using (auth.uid() = user_id);

-- Policies pour savings_goals
create policy "Users can view their own savings goals"
  on public.savings_goals for select
  using (auth.uid() = user_id);

create policy "Users can manage their own savings goals"
  on public.savings_goals for all
  using (auth.uid() = user_id);

-- Seeder les catégories
insert into public.categories (id, name, type, icon, color) values
  ('nourriture', 'Nourriture', 'expense', 'Utensils', '#EF4444'),
  ('logement', 'Logement', 'expense', 'Home', '#F59E0B'),
  ('transport', 'Transport', 'expense', 'Car', '#3B82F6'),
  ('abonnements', 'Abonnements', 'expense', 'CreditCard', '#8B5CF6'),
  ('loisirs', 'Loisirs', 'expense', 'Smile', '#EC4899'),
  ('sante', 'Santé', 'expense', 'Heart', '#10B981'),
  ('education', 'Éducation', 'expense', 'BookOpen', '#6366F1'),
  ('autres', 'Autres', 'expense', 'MoreHorizontal', '#6B7280'),
  ('salaire', 'Salaire', 'income', 'Briefcase', '#10B981'),
  ('bonus', 'Bonus', 'income', 'Gift', '#F59E0B');
```

### 4. Créer le fichier .env.local

```bash
cp .env.local.example .env.local
```

Remplir les variables d'environnement avec les valeurs de Supabase.

### 5. Démarrer l'application

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

## 🛠️ Architecture

- **Frontend** : Next.js 14 App Router
- **Auth** : Supabase Auth
- **Database** : PostgreSQL via Supabase
- **State** : Zustand
- **Styling** : TailwindCSS
- **Charts** : Recharts
- **Icons** : Lucide React

## 📁 Structure du projet

```
├── app/                    # Pages et layouts Next.js
├── components/             # Composants réutilisables
├── lib/                    # Utilitaires et configurations
├── store/                  # Zustand stores
├── types/                  # Types TypeScript
└── supabase/              # Migrations SQL
```

## 📚 Fonctionnalités

✅ Authentification Supabase
✅ Tableau de bord en temps réel
✅ Gestion des transactions
✅ Système de budget par catégorie
✅ Analytics et graphiques
✅ Système d'épargne
✅ Mode sombre/clair
✅ Design responsive

## 🚀 Production

Pour déployer :

```bash
npm run build
npm start
```

Ou utiliser Vercel : `vercel`
