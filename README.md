# Black Dashboard — React Admin Panel

A modern, dark-themed admin dashboard built with React 19, MUI 9, and Recharts. Features a responsive layout with a collapsible sidebar, dynamic navbar, and 11 fully designed pages.

![React](https://img.shields.io/badge/React-19.2-blue)
![MUI](https://img.shields.io/badge/MUI-9.0-purple)
![Vite](https://img.shields.io/badge/Vite-8.0-yellow)

---

## Features

- **Responsive layout** — Full-width navbar above a collapsible sidebar; mobile drawer with hamburger toggle
- **Hover-to-expand sidebar** — Collapses to icons, expands on hover or toggle
- **Dynamic navbar** — Page title updates per route; mobile menu expands with white background showing all actions
- **11 pages** — Dashboard, User Profile, Billing, Timeline, Tables, Analytics, Maps, Settings, Buttons, Modals, Forms
- **Interactive charts** — Line chart with tab switching (Accounts/Purchases/Sessions), bar chart for revenue vs expenses
- **Task management** — Checkbox toggling with edit actions
- **Global sales table** — 7 countries with progress bars and color-coded share percentages
- **Dark theme** — Consistent `#1a1e2e` / `#27293d` color scheme with `#fbc658`, `#00d4aa`, `#fd2d94` accents

---

## Tech Stack

| Layer         | Technology                                      |
| ------------- | ----------------------------------------------- |
| Framework     | [React 19](https://react.dev)                   |
| UI Library    | [MUI 9](https://mui.com) (Grid v2 API)         |
| Charts        | [Recharts 3](https://recharts.org)              |
| Routing       | [React Router 7](https://reactrouter.com)       |
| Build Tool    | [Vite 8](https://vite.dev)                      |
| Linting       | ESLint with react-hooks and react-refresh plugins |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd dashboard_1

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview   # Preview the production build locally
```

---

## Project Structure

```
src/
├── components/
│   ├── common/              # Reusable UI components
│   │   ├── DashboardCard    # Card wrapper with title, subtitle, action slot
│   │   ├── Footer           # Page footer with links and copyright
│   │   └── PageHeader       # Page title with "Back to Dashboard" navigation
│   ├── dashboard/           # Dashboard-specific components
│   │   ├── GlobalSalesCard  # Sales by country with progress bars
│   │   ├── ManagementTable  # Employee table with edit/delete actions
│   │   └── TasksCard        # Checklist with toggle and edit icons
│   ├── Navbar               # Top navigation bar (responsive, fixed)
│   ├── PerformanceChart     # Line chart with tab-based data switching
│   ├── Sidebar              # Collapsible sidebar with nested menu items
│   └── StatCard             # Metric card with icon, value, and change indicator
├── context/
│   └── SidebarContext       # Sidebar state management (open, hover, mobile)
├── data/
│   └── dummy                # Centralized sample data for all pages
├── layouts/
│   └── MainLayout           # App shell: Navbar + Sidebar + content area
├── pages/
│   ├── Analytics            # Revenue vs expenses bar chart with KPI cards
│   ├── Billing              # Invoice table with payment summary cards
│   ├── Buttons              # Button style showcase (filled, outlined, sizes)
│   ├── Dashboard            # Main dashboard with stats, chart, tasks, sales
│   ├── Forms                # Form elements (inputs, selects, radios, sliders)
│   ├── Maps                 # Map placeholder with country stat cards
│   ├── Modals               # Dialog variations (info, success, warning, danger)
│   ├── Settings             # Notification toggles and password change form
│   ├── Tables               # Full employee directory with status and actions
│   ├── Timeline             # Vertical timeline of project milestones
│   └── UserProfile          # Editable profile form with avatar card
├── styles/
│   └── shared               # Shared style constants (table, input styles)
├── App                      # Router configuration and provider wrappers
├── main                     # Application entry point
└── theme                    # MUI theme (dark mode, palette, component overrides)
```

---

## Routes

| Path                 | Page          | Description                          |
| -------------------- | ------------- | ------------------------------------ |
| `/dashboard`         | Dashboard     | Main overview with stats and charts  |
| `/profile`           | User Profile  | Account information and edit form    |
| `/billing`           | Billing       | Invoice history and payment summary  |
| `/timeline`          | Timeline      | Project milestones activity log      |
| `/tables`            | Tables        | Employee directory data table        |
| `/analytics`         | Analytics     | Revenue and expense insights         |
| `/maps`              | Maps          | Geographic data with country stats   |
| `/settings`          | Settings      | Notification and security preferences|
| `/components/buttons`| Buttons       | Button style variations              |
| `/components/modals` | Modals        | Dialog and modal examples            |
| `/components/forms`  | Forms         | Form input components                |

All non-dashboard pages include a **← Back to Dashboard** link. Unknown routes redirect to `/dashboard`.

---

## Architecture Decisions

- **MUI Grid v2 API** — Uses `size` prop instead of deprecated `item`/`xs`/`md` props (required for MUI 9)
- **No unnecessary `React` imports** — Vite's automatic JSX transform handles this
- **Shared style constants** — Table and input styles extracted to `styles/shared.js` to avoid duplication across 6+ files
- **Context-based sidebar** — `SidebarContext` manages open/hover/mobile state, consumed by both Navbar and Sidebar
- **Hover-to-expand** — Sidebar expands on mouse enter when collapsed via toggle, collapses on mouse leave (desktop only)
- **CSS-only hover effects** — StatCard uses `&:hover` transform instead of managed state
- **Centralized dummy data** — All sample data lives in `data/dummy.js` for single-source-of-truth

---

## Scripts

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `npm run dev`    | Start Vite dev server with HMR     |
| `npm run build`  | Production build to `dist/`        |
| `npm run preview`| Preview production build locally   |
| `npm run lint`   | Run ESLint across the project      |

---

## License

This project is private and not licensed for redistribution.
