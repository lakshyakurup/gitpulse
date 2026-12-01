# gitpulse

<p align="center">
  <strong>Real-time Developer Portfolio Tracker & Telemetry Dashboard</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

<p align="center">
  High-performance DevOps analytics built for scalable cloud monitoring.<br/>
  Aggregates live GitHub API metrics with smart client-side caching.
</p>

---

## Overview

**gitpulse** is a real-time developer portfolio and telemetry dashboard.  
It pulls live data from the GitHub API, processes engagement metrics, and visualizes everything in a fast, modern UI.

### Key Goals

| Goal                    | Target          | Status      |
|-------------------------|-----------------|-------------|
| API Latency             | < 200ms         | In progress |
| Cache Hit Overhead Cut  | 45%             | Planned     |
| Uptime                  | 99.9%           | Planned     |
| Real-time Updates       | Yes             | Planned     |
| Dark Mode First         | Yes             | Done        |

---

## Architecture

```mermaid
flowchart LR
    A[Browser] --> B[Next.js App Router]
    B --> C[Client Cache]
    C --> D[GitHub API]
    B --> E[Metrics Engine]
    E --> F[Dashboard UI]
    D --> E
```

**Simple flow:**
1. User opens the dashboard
2. Next.js serves the page
3. Client-side cache checks for fresh data
4. If needed → call GitHub API
5. Metrics engine calculates scores
6. UI renders cards + graphs

---

## Tech Stack

| Layer          | Technology              | Purpose                          |
|----------------|-------------------------|----------------------------------|
| Framework      | Next.js 15              | App Router + SSR/SSG             |
| Language       | TypeScript              | Type safety                      |
| Styling        | Tailwind CSS            | Utility-first design             |
| Data Fetching  | GitHub REST / GraphQL   | Live metrics                     |
| Caching        | Client-side + SWR/React Query | Reduce API calls            |
| Scripts        | Python 3                | Offline metrics helpers          |
| Build          | Makefile                | Common developer commands        |

---

## Project Structure

```text
gitpulse/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/          # UI components
│   ├── lib/                 # Core logic (metrics, api)
│   └── types/               # TypeScript interfaces
├── scripts/                 # Python helpers
├── public/                  # Static assets
├── examples/                # Language demos (optional)
├── Makefile
├── package.json
└── README.md
```

---

## Metrics Engine

We calculate a simple **Engagement Score** for every repository:

```
Score = (Stars × 1.5) + (Forks × 2.0) − (Open Issues × 0.3)
```

### Example Ranking

| Rank | Repository            | Stars | Forks | Issues | Score  |
|------|-----------------------|-------|-------|--------|--------|
| 1    | awesome-dashboard     | 45    | 8     | 4      | 75.3   |
| 2    | gitpulse              | 12    | 3     | 1      | 19.2   |
| 3    | telemetry-kit         | 7     | 1     | 0      | 12.5   |

```text
Engagement Score Distribution

awesome-dashboard  ████████████████████████████████████  75.3
gitpulse           █████████                             19.2
telemetry-kit      ██████                                12.5
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/lakshyakurup/gitpulse.git
cd gitpulse
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Useful Make commands

```bash
make python     # Run Python metrics helper
make help       # Show all commands
```

---

## Features Roadmap

| Feature                        | Priority | Status         |
|--------------------------------|----------|----------------|
| Live GitHub stats cards        | High     | In Progress    |
| Contribution graph             | High     | Planned        |
| Repository ranking             | High     | Done (logic)   |
| Client-side caching            | High     | Planned        |
| Dark / Light theme toggle      | Medium   | Planned        |
| Export metrics (JSON / CSV)    | Medium   | Planned        |
| Multi-user support             | Low      | Future         |
| Mobile responsive polish       | Medium   | In Progress    |

---

## Performance Targets

| Metric                  | Target     | Current |
|-------------------------|------------|--------|
| First Contentful Paint  | < 1.2s     | —      |
| API Response (cached)   | < 50ms     | —      |
| API Response (cold)     | < 200ms    | —      |
| Lighthouse Performance  | > 90       | —      |
| Bundle Size (JS)        | < 150kb    | —      |

---

## Contributing

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

MIT © [Lakshya Kurup](https://github.com/lakshyakurup)

---

<p align="center">
  Built with ❤️ for developers who love clean metrics and fast dashboards.
</p>
