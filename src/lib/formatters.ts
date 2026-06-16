export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-IN").format(Math.round(value));

export const formatPercent = (value: number, digits = 2) =>
  `${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value)}%`;
