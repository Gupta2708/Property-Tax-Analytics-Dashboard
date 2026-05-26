# UPYOG Property Tax Analytics Dashboard — Project Context

## Assessment Context

This project is for the Technical Assessment for the Intern (Technical) position under the National Urban Digital Mission (NUDM) at NIUA.

The required deliverable is a frontend-only React dashboard for the UPYOG multi-tenant platform.

The app must load a local JSON dataset directly in React, display meaningful property tax KPIs, include comparison charts, and integrate an AI chat assistant that can answer questions about the dataset.

Backend is not required.

## Dataset

The provided file is:

properties.json

It contains exactly 1,000 property records across 10 Indian cities.

The 10 tenants/cities are:

- Delhi
- Mumbai
- Pune
- Bengaluru
- Chennai
- Hyderabad
- Ahmedabad
- Kolkata
- Jaipur
- Lucknow

Each record has:

```ts
type PropertyRecord = {
  property_id: string;
  tenant: string;
  owner_name: string;
  property_type: string;
  ward: string;
  area_sqft: number;
  status: "Approved" | "Rejected" | "Pending";
  annual_tax_inr: number;
  collection_inr: number;
  registration_date: string;
  floor_count: number;
  address: string;
};