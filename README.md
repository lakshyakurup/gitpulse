# gitpulse

Real-time developer portfolio tracker & telemetry dashboard.

Built with **Next.js**, **TypeScript**, and **Tailwind CSS**.  
Aggregates live GitHub API metrics with client-side caching for low latency.

## Features (planned / in progress)

- Live GitHub stats (stars, forks, PRs, contributions)
- Portfolio overview
- Lightweight caching layer
- Clean & fast UI

## Project Structure

```
gitpulse/
├── src/                  # Main application code (TypeScript)
│   ├── types/            # Shared types
│   ├── lib/              # Core logic & API helpers
│   └── components/       # UI components
├── scripts/              # Utility scripts (Python)
├── public/               # Static assets & simple preview
├── Makefile              # Common commands
└── package.json
```

## Quick Start

```bash
# Install dependencies (once package.json is ready)
npm install

# Run development server
npm run dev

# Run Python metrics helper
make python
```

## Status

This repo is being actively built. Core scaffolding is now in place.
