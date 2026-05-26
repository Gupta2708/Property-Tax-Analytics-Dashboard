import { getCitySummaries, getGlobalStatusCounts, getTopCollectionCity, getMostPendingCity } from "./analytics";
import { formatINR, formatNumber, formatPercent } from "./formatters";
import type { CitySummary, PropertyRecord, PropertyStatus } from "../types/property";

const normalize = (value: string) => value.toLowerCase().replace(/[?.]/g, "").trim();

const findCity = (question: string, cities: CitySummary[]) =>
  cities.find((city) => question.includes(city.city.toLowerCase()));

const findStatus = (question: string): PropertyStatus | undefined => {
  if (question.includes("approved")) return "Approved";
  if (question.includes("rejected")) return "Rejected";
  if (question.includes("pending")) return "Pending";
  return undefined;
};

export function getFallbackAnswer(question: string, data: PropertyRecord[]) {
  const q = normalize(question);
  const cities = getCitySummaries(data);
  const topCity = getTopCollectionCity(data);
  const pendingCity = getMostPendingCity(data);
  const status = findStatus(q);
  const city = findCity(q, cities);

  if (q.includes("highest") && q.includes("collection")) {
    return `${topCity.city} has the highest total collection at ${formatINR(topCity.collection, 2)}.`;
  }

  if (q.includes("most pending")) {
    return `${pendingCity.city} has the most pending properties, with ${formatNumber(pendingCity.pending)} pending records.`;
  }

  if ((q.includes("percentage") || q.includes("%")) && q.includes("delhi") && (q.includes("approved") || q.includes("approval"))) {
    const delhi = cities.find((item) => item.city === "Delhi");
    return delhi
      ? `Delhi has ${formatNumber(delhi.approved)} approved properties out of ${formatNumber(delhi.registrations)}, so its approval percentage is ${formatPercent(delhi.approvalRate)}.`
      : "Delhi is not present in the analytics summary.";
  }

  if (q.includes("pune") && q.includes("jaipur") && (q.includes("compare") || q.includes("registration") || q.includes("vs"))) {
    const pune = cities.find((item) => item.city === "Pune");
    const jaipur = cities.find((item) => item.city === "Jaipur");
    if (pune && jaipur) {
      const difference = Math.abs(pune.registrations - jaipur.registrations);
      const leader = pune.registrations > jaipur.registrations ? "Pune" : "Jaipur";
      return `Pune has ${formatNumber(pune.registrations)} registrations and Jaipur has ${formatNumber(jaipur.registrations)}. ${leader} has ${formatNumber(difference)} more registrations.`;
    }
  }

  if (city && status) {
    const count = city[status.toLowerCase() as "approved" | "rejected" | "pending"];
    return `${city.city} has ${formatNumber(count)} ${status.toLowerCase()} properties.`;
  }

  if (city && q.includes("collection")) {
    return `${city.city}'s total collection is ${formatINR(city.collection, 2)}.`;
  }

  if (city && (q.includes("registration") || q.includes("properties") || q.includes("count"))) {
    return `${city.city} has ${formatNumber(city.registrations)} registered properties in the dataset.`;
  }

  if (status && (q.includes("total") || q.includes("how many") || q.includes("count"))) {
    const counts = getGlobalStatusCounts(data);
    return `Across all cities, there are ${formatNumber(counts[status])} ${status.toLowerCase()} properties.`;
  }

  if (q.includes("total") && q.includes("collection")) {
    const total = cities.reduce((sum, item) => sum + item.collection, 0);
    return `Total collection across all cities is ${formatINR(total, 2)}.`;
  }

  if (q.includes("how many") && (q.includes("city") || q.includes("cities") || q.includes("tenant"))) {
    return `The dataset covers ${formatNumber(cities.length)} cities: ${cities.map((item) => item.city).join(", ")}.`;
  }

  return "I can answer this from local analytics for city collections, registrations, status counts, approval rates, pending properties, and Pune vs Jaipur comparison. The requested answer is not available from the compact summary.";
}
