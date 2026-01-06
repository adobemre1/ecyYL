# 🌌 eCy Full-Stack Autonomous Ecosystem (Marvel Edition)

Welcome to the **eCy Ecosystem**, an advanced, full-stack autonomous revenue generation platform built with production-grade engineering principles.

## 🏗️ Architecture Overview

The system consists of three primary microservices coordinated for maximum performance and reliability.

### 1. 🧠 Revenue Engine (Backend v2.5)
- **Core**: TypeScript + Express API.
- **DBMS**: Better-SQLite3 with Write-Ahead Logging (WAL) and atomic transactions.
- **Intelligence**: 
  - **Financial Projector**: Linear Regression (Least Squares) engine for revenue forecasting.
  - **Automation Bots**: Fiverr & Upwork autonomous crawlers using Playwright.
- **Port**: `3001`

### 2. 📊 Apex Console (Operational Dashboard)
- **Core**: Next.js (App Router) + Tailwind + Lucide.
- **Visuals**: Real-time Recharts integration for system telemetry and financial projection.
- **Port**: `3000`

### 3. 🛡️ TubeGenius (Admin & Control)
- **Core**: Vite + React + TypeScript.
- **Role**: High-frequency control panel for E2E pipeline state management.
- **Port**: `5173`

---

## 🚀 Deployment & Management

The entire ecosystem is managed via **PM2 (Process Manager 2)** for production stability.

### One-Click Start
```bash
pm2 start ecosystem.config.js
```

### Monitoring
```bash
pm2 monit
```

### Manual Controls
- **Start All**: `.\start-all.ps1`
- **Backend Build**: `cd revenue-engine && npx tsc`
- **Apex Lint**: `cd ssrgp-apex && npm run lint`

---

## 📐 Engineering Calculations
- **Revenue Slope**: $\Delta y / \Delta x$ calculated over 30-day windows.
- **Confidence Score**: $R^2$ determination coefficient mapped to UI trust levels.
- **Auto-Niche Discovery**: Proprietary filtering of high-yield trends using Gemini-3 AI.

**Built by Antigravity AI for ECY.**
