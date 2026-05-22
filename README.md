# Nova Admin Dashboard

A modern **E-Commerce Admin Dashboard** built for frontend portfolio and internship interviews.

**Live Demo:** Deploy to [Vercel](https://vercel.com) after pushing to GitHub.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![React](https://img.shields.io/badge/React-19-61dafb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)

## Why This Project?

Companies love candidates who can build **dashboard UIs** — data tables, charts, filters, and responsive layouts. This project uses only skills from a typical frontend CV (React, Next.js, Tailwind, REST APIs, Context API).

## Features

- **Dashboard Overview** — KPI stat cards, revenue area chart, category pie chart, recent orders
- **Users Management** — Search, role/status filters, sortable data table with pagination
- **Orders Management** — Search, status filter, sortable table
- **Analytics** — Revenue trend, orders bar chart, category breakdown
- **Settings** — Light/Dark theme (saved in `localStorage` via Context API)
- **Responsive Sidebar** — Collapsible on desktop, slide-out on mobile
- **REST API** — Next.js API routes (`/api/stats`, `/api/users`, `/api/orders`, `/api/revenue`)
- **Data Fetching** — Custom `useFetch` hook with `fetch()` + loading/error states

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16 (App Router) | Framework, routing, API routes |
| React 19 | UI components |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling, dark mode |
| Context API | Theme + sidebar state |
| localStorage | Persist theme preference |
| Recharts | Charts (Area, Bar, Pie) |
| Lucide React | Icons |
| Fetch API | REST data fetching |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── (dashboard)/     # Dashboard pages (/, /users, /orders, etc.)
│   └── api/             # REST API routes
├── components/
│   ├── dashboard/       # Charts, stat cards
│   ├── layout/          # Sidebar, header
│   └── ui/              # Reusable UI (table, badge, search)
├── context/             # ThemeProvider, SidebarProvider
├── hooks/               # useFetch
├── data/                # Mock data (used by API routes)
└── types/               # TypeScript interfaces
```

## API Endpoints

| Endpoint | Method | Query Params |
|----------|--------|--------------|
| `/api/stats` | GET | — |
| `/api/users` | GET | `search`, `role`, `status` |
| `/api/orders` | GET | `search`, `status` |
| `/api/revenue` | GET | — |

## Deploy on Vercel

1. Push this repo to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Deploy (zero config for Next.js)

## Interview Talking Points

1. **Why Next.js?** — App Router for layouts, API routes for mock REST backend, easy Vercel deploy
2. **State management?** — Context API for global theme/sidebar; local state for filters; localStorage for persistence
3. **How do you fetch data?** — Custom `useFetch` hook wrapping `fetch()`, with loading/error handling
4. **Responsive design?** — Mobile sidebar overlay, collapsible desktop sidebar, CSS Grid layouts
5. **Recharts?** — Industry-standard React chart library; easy to explain vs D3

## Author

**Umar Shafeeq** — Frontend Developer  
Lahore, Pakistan
