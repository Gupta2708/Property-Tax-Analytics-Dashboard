export type PropertyStatus = "Approved" | "Rejected" | "Pending";

export type PropertyRecord = {
  property_id: string;
  tenant: string;
  owner_name: string;
  property_type: string;
  ward: string;
  area_sqft: number;
  status: PropertyStatus;
  annual_tax_inr: number;
  collection_inr: number;
  registration_date: string;
  floor_count: number;
  address: string;
};

export type TenantFilterValue = "All Cities" | string;

export type CitySummary = {
  city: string;
  registrations: number;
  approved: number;
  rejected: number;
  pending: number;
  annualTax: number;
  collection: number;
  approvalRate: number;
  collectionEfficiency: number;
};
