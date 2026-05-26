export const formatINR = (value: number, maximumFractionDigits = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits,
  }).format(value);

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

export const formatPercent = (value: number, digits = 2) =>
  `${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value)}%`;
