# Community Help Hub — Frontend

React + Vite + Tailwind frontend for the Community Help Hub platform.

---

## ⚡ Quick start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment

The `.env` file is already included with:

```
VITE_API_URL=http://localhost:5000/api
```

Update this URL once your backend is deployed.

### 3. Start the dev server

```bash
npm run dev
```

Visit `http://localhost:5173`

---

## 📦 Packages already in package.json

These are declared and will install with `npm install`:

| Package | Purpose |
|---|---|
| `react` + `react-dom` | UI framework |
| `react-router-dom` | Client-side routing |
| `axios` | HTTP requests to backend API |
| `react-hot-toast` | Toast notifications |
| `react-icons` | Icon library (Remix Icons used throughout) |
| `tailwindcss` | Utility-first CSS |
| `vite` + `@vitejs/plugin-react` | Build tool |
| `autoprefixer` + `postcss` | CSS processing |

---

## 📦 Packages to install later (when you need them)

Run these when you reach the relevant phase:

```bash
# Charts for Analytics page (Phase 5)
npm install recharts

# Date formatting helpers
npm install date-fns

# Form validation (optional — replaces manual validation)
npm install react-hook-form zod @hookform/resolvers

# Image lazy loading
npm install react-intersection-observer
```

---

## 🗂 Project structure

```
src/
├── components/       # Reusable UI components
│   ├── common/       # Button, Input, Modal, Loader, Pagination
│   ├── layout/       # Navbar, Footer, Sidebar, DashboardLayout
│   ├── providers/    # ProviderCard, ProviderDetails, etc.
│   ├── reviews/      # ReviewCard, ReviewForm
│   └── dashboard/    # StatsCard, RecentReviews, AnalyticsCard
├── pages/
│   ├── public/       # Home, About, Providers, ProviderProfile, Contact
│   ├── auth/         # Login, Register, ForgotPassword
│   ├── user/         # Dashboard, Profile, Favorites, Settings
│   ├── provider/     # Dashboard, EditProfile, Portfolio, Reviews, Analytics
│   └── admin/        # Dashboard, Users, Providers, Categories, Reports
├── routes/           # AppRoutes + role-based guards
├── context/          # AuthContext, ThemeContext
├── hooks/            # useAuth, useProvider, useReviews
├── services/         # api.js + all service modules
├── utils/            # formatDate, truncateText, generateStars
└── constants/        # roles.js, categories.js
```

---

## 🔐 Auth flow

- JWT token stored in `localStorage`
- Auto-attached to every API request via axios interceptor
- 401 responses auto-redirect to `/login`
- Route guards: `ProtectedRoute` → `UserRoute` / `ProviderRoute` / `AdminRoute`

---

## 🎨 Design system

- **Primary color:** Green (`#16a34a` — Tailwind `primary-600`)
- **Fonts:** DM Sans (body) + Fraunces (display headings)
- **Components:** `.btn-primary`, `.btn-secondary`, `.btn-outline`, `.input`, `.card`, `.badge-green`, `.badge-gray`

---

## 🚀 Build for production

```bash
npm run build
```

Output in `dist/` — deploy to Vercel, Netlify, or any static host.
