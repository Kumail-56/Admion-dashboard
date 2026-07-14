# Nexus Admin — Premium SaaS Dashboard

A production-ready admin dashboard built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts, and Firebase. Designed to rival the dashboards of Stripe, Vercel, and Linear.

![Nexus Admin](https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800)

## Features

- **Authentication** — Sign up, login, logout, forgot password, Google sign-in, protected routes, session persistence, loading screen.
- **Dashboard** — 8 stat cards, revenue chart, orders chart, device analytics, recent activity, recent orders, latest users, quick actions, pending tasks, notifications feed.
- **Analytics** — Revenue & orders, user growth, traffic analytics, device/country/browser breakdowns, sales by category, conversion funnel.
- **Users** — Professional data table with search, pagination, sorting, role/status filtering, view/edit/delete.
- **Products** — Product cards with images, categories, price, stock, ratings, search, sorting, filters.
- **Orders** — Searchable, filterable order table with detail modal.
- **Invoices** — Invoice table with status filters and summary stats.
- **Messages** — Full chat interface with conversation list and message panel.
- **Notifications** — Notification feed with type filters, mark read, delete.
- **Calendar** — Monthly and weekly views with upcoming events.
- **Tasks** — Kanban board and list view with priority labels, progress bars, due dates.
- **Reports** — Charts and downloadable report list.
- **Settings** — Profile, security (change password, 2FA), notifications, language, appearance (dark/light).
- **Profile** — User info, account stats, recent activity.
- **Help Center** — Searchable knowledge base, FAQ, contact support.
- **404 Page** — Beautiful not-found page.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS (dark mode default) |
| Routing | React Router v6 (lazy loading + code splitting) |
| Animation | Framer Motion |
| Charts | Recharts |
| Auth & DB | Firebase (Auth + Firestore) |
| Icons | Lucide React |

## Quick Start

```bash
npm install
npm run dev
```

The app runs in **demo mode** by default — no Firebase credentials required. You can sign in with any email/password or use the Google button to explore all features immediately.

## Firebase Setup (Optional)

To connect real Firebase Auth and Firestore:

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Enable **Authentication** → Sign-in method → Email/Password and Google.
3. Create a **Firestore Database**.
4. Go to Project Settings → General → Your apps → Add a web app.
5. Copy the config values into a `.env` file (copy from `.env.example`):

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

6. Restart `npm run dev`. The app will now use real Firebase.

### Firestore Data Model

The app is designed to work with these collections:

- `users` — `{ name, email, avatar, role, status, joined, lastActive, location, spend, orders }`
- `products` — `{ name, category, price, stock, rating, reviews, image, status }`
- `orders` — `{ customer, email, product, amount, status, date, channel }`
- `tasks` — `{ title, description, priority, status, assignee, dueDate, progress, tags }`
- `notifications` — `{ type, title, description, time, read }`
- `messages` — `{ sender, avatar, preview, time, unread, online }`
- `invoices` — `{ number, client, amount, status, issued, due }`
- `activity` — `{ actor, action, target, time, type }`

Each authenticated user should only access their own data. Use Firestore Security Rules to enforce ownership.

## Build

```bash
npm run build
```

Produces an optimized bundle in `dist/`.

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Go to [vercel.com](https://vercel.com) → New Project → Import the repo.
3. Add the Firebase environment variables (from `.env.example`) in Vercel's project settings.
4. Deploy. Vercel auto-detects Vite — no extra config needed. A `vercel.json` is included for SPA routing fallback.

## Project Structure

```
src/
├── components/
│   ├── auth/          # Auth layout
│   ├── layout/        # Sidebar, Topbar, Footer, Breadcrumbs
│   ├── ui/            # Reusable: Card, Button, Badge, Avatar, Modal, etc.
│   ├── ErrorBoundary.tsx
│   ├── LoadingScreen.tsx
│   └── PageTransition.tsx
├── contexts/          # Auth, Theme, Toast providers
├── lib/               # Firebase, mock backend, data, utils, navigation
├── pages/
│   ├── auth/          # Login, Signup, ForgotPassword
│   ├── DashboardPage.tsx
│   ├── AnalyticsPage.tsx
│   ├── UsersPage.tsx
│   ├── ProductsPage.tsx
│   ├── OrdersPage.tsx
│   ├── InvoicesPage.tsx
│   ├── MessagesPage.tsx
│   ├── NotificationsPage.tsx
│   ├── CalendarPage.tsx
│   ├── TasksPage.tsx
│   ├── ReportsPage.tsx
│   ├── SettingsPage.tsx
│   ├── ProfilePage.tsx
│   ├── HelpCenterPage.tsx
│   └── NotFoundPage.tsx
├── routes.tsx
├── App.tsx
└── main.tsx
```

## License

MIT
