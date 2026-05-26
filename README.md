# UPYOG Property Tax Analytics Dashboard

Frontend-only React technical assessment project for the NUDM Intern Technical Assessment at NIUA.

The dashboard analyzes 1,000 UPYOG property tax records across 10 Indian city tenants. It loads the local JSON dataset directly in React, calculates KPIs, renders comparison charts, provides a searchable property explorer, and includes an AI-style data assistant with Gemini support plus a local fallback engine.

## Features

- KPI dashboard for total registrations, approved properties, rejected properties, and collection.
- Tenant filter for Delhi, Mumbai, Pune, Bengaluru, Chennai, Hyderabad, Ahmedabad, Kolkata, Jaipur, and Lucknow.
- Recharts visualizations for collection by city, status counts by city, and property type distribution.
- Gemini 1.5 Flash assistant using a compact analytics summary instead of sending raw records.
- Local fallback answer engine when `VITE_GEMINI_API_KEY` is missing.
- Searchable recent property table with status badges and INR formatting.
- Responsive GovTech analytics UI with glassmorphism cards, motion, and polished states.

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- Recharts
- Framer Motion
- Lucide React
- Google Gemini API

## Screenshots

Add screenshots here after running the project locally:

- Dashboard overview
- City comparison charts
- AI data assistant
- Property explorer

## Setup

Install dependencies:

```bash
npm install
```

Create a local environment file if you want Gemini answers:

```bash
cp .env.example .env
```

Then set:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Structure

```text
src/
  App.tsx
  main.tsx
  index.css
  data/
    properties.json
  types/
    property.ts
  lib/
    analytics.ts
    formatters.ts
    ai.ts
    fallbackChat.ts
  components/
    Header.tsx
    TenantFilter.tsx
    KpiCard.tsx
    InsightCard.tsx
    DashboardCharts.tsx
    CollectionBarChart.tsx
    StatusGroupedChart.tsx
    PropertyTypeDonut.tsx
    ChatAssistant.tsx
    PropertyTable.tsx
    EmptyState.tsx
    AnimatedNumber.tsx
```

## Calculation Notes

All KPI and chart values are computed from `src/data/properties.json` in the frontend. The dashboard does not hardcode KPI values in UI components.

Validation values from the dataset:

- Total records: 1,000
- Approved: 610
- Rejected: 185
- Pending: 205
- Total collection: ₹21,80,169.20
- Highest collection city: Mumbai, ₹3,58,745.91
- Mumbai rejected count: 14
- Delhi approval rate: 51 out of 93, or 54.84%
- Most pending city: Ahmedabad, 27
- Pune registrations: 86
- Jaipur registrations: 100

## AI Assistant

The assistant builds a compact analytics summary containing global totals, per-city totals, status counts, top collection city, most pending city, approval percentages, collection efficiency, and city comparison data.

Only the summary and the user question are sent to Gemini. If Gemini is not configured, the app shows `Gemini key not configured — using local analytics mode` and uses deterministic local analytics for common assessment questions.

## Deployment Notes

This is a static frontend app. It can be deployed to Netlify, Vercel, GitHub Pages, or any static host after running `npm run build`. Configure `VITE_GEMINI_API_KEY` in the deployment platform if Gemini responses are required.
