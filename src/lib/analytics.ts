import type { CitySummary, PropertyRecord, PropertyStatus, TenantFilterValue } from "../types/property";

const STATUS_ORDER: PropertyStatus[] = ["Approved", "Rejected", "Pending"];

export const getTenants = (data: PropertyRecord[]) =>
  Array.from(new Set(data.map((item) => item.tenant))).sort((a, b) => a.localeCompare(b));

export const filterByTenant = (data: PropertyRecord[], tenant: TenantFilterValue) =>
  tenant === "All Cities" ? data : data.filter((item) => item.tenant === tenant);

export const getKpis = (data: PropertyRecord[], tenant: TenantFilterValue = "All Cities") => {
  const filtered = filterByTenant(data, tenant);
  return {
    totalProperties: filtered.length,
    approved: filtered.filter((item) => item.status === "Approved").length,
    rejected: filtered.filter((item) => item.status === "Rejected").length,
    totalCollection: filtered.reduce((sum, item) => sum + item.collection_inr, 0),
  };
};

export const getCitySummaries = (data: PropertyRecord[]): CitySummary[] =>
  getTenants(data).map((city) => {
    const cityRecords = data.filter((item) => item.tenant === city);
    const approved = cityRecords.filter((item) => item.status === "Approved").length;
    const rejected = cityRecords.filter((item) => item.status === "Rejected").length;
    const pending = cityRecords.filter((item) => item.status === "Pending").length;
    const annualTax = cityRecords.reduce((sum, item) => sum + item.annual_tax_inr, 0);
    const collection = cityRecords.reduce((sum, item) => sum + item.collection_inr, 0);
    return {
      city,
      registrations: cityRecords.length,
      approved,
      rejected,
      pending,
      annualTax,
      collection,
      approvalRate: cityRecords.length ? (approved / cityRecords.length) * 100 : 0,
      collectionEfficiency: annualTax ? (collection / annualTax) * 100 : 0,
    };
  });

export const getStatusCountsByCity = (data: PropertyRecord[]) =>
  getCitySummaries(data).map(({ city, approved, rejected, pending }) => ({
    city,
    Approved: approved,
    Rejected: rejected,
    Pending: pending,
  }));

export const getPropertyTypeDistribution = (data: PropertyRecord[], tenant: TenantFilterValue = "All Cities") => {
  const counts = filterByTenant(data, tenant).reduce<Record<string, number>>((acc, item) => {
    acc[item.property_type] = (acc[item.property_type] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export const getTopCollectionCity = (data: PropertyRecord[]) =>
  [...getCitySummaries(data)].sort((a, b) => b.collection - a.collection)[0];

export const getMostPendingCity = (data: PropertyRecord[]) =>
  [...getCitySummaries(data)].sort((a, b) => b.pending - a.pending)[0];

export const getApprovalRate = (data: PropertyRecord[], tenant: TenantFilterValue = "All Cities") => {
  const filtered = filterByTenant(data, tenant);
  if (!filtered.length) return 0;
  return (filtered.filter((item) => item.status === "Approved").length / filtered.length) * 100;
};

export const getCollectionEfficiency = (data: PropertyRecord[], tenant: TenantFilterValue = "All Cities") => {
  const filtered = filterByTenant(data, tenant);
  const annualTax = filtered.reduce((sum, item) => sum + item.annual_tax_inr, 0);
  const collection = filtered.reduce((sum, item) => sum + item.collection_inr, 0);
  return annualTax ? (collection / annualTax) * 100 : 0;
};

export const getGlobalStatusCounts = (data: PropertyRecord[]) =>
  STATUS_ORDER.reduce<Record<PropertyStatus, number>>((acc, status) => {
    acc[status] = data.filter((item) => item.status === status).length;
    return acc;
  }, { Approved: 0, Rejected: 0, Pending: 0 });

export const buildAiSummary = (data: PropertyRecord[]) => {
  const citySummaries = getCitySummaries(data);
  const topCollectionCity = getTopCollectionCity(data);
  const mostPendingCity = getMostPendingCity(data);
  const totalAnnualTax = data.reduce((sum, item) => sum + item.annual_tax_inr, 0);
  const totalCollection = data.reduce((sum, item) => sum + item.collection_inr, 0);

  return {
    scope: "UPYOG property tax analytics dataset",
    totalRecords: data.length,
    globalTotals: {
      statusCounts: getGlobalStatusCounts(data),
      annualTax: totalAnnualTax,
      collection: totalCollection,
      collectionEfficiency: totalAnnualTax ? (totalCollection / totalAnnualTax) * 100 : 0,
    },
    cities: citySummaries,
    topCollectorCity: topCollectionCity,
    mostPendingCity,
    propertyTypeDistributionAllCities: getPropertyTypeDistribution(data, "All Cities"),
  };
};
