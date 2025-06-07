export const PROPERTY_TYPES = [
  { value: "all", label: "All Types" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "luxury", label: "Luxury" },
];

export const PRICE_RANGES = [
  { value: "any", label: "Any Price" },
  { value: "500000-1000000", label: "$500K - $1M" },
  { value: "1000000-5000000", label: "$1M - $5M" },
  { value: "5000000-999999999", label: "$5M+" },
];

export const CLEANING_SERVICE_TYPES = [
  { value: "weekly", label: "Weekly" },
  { value: "bi-weekly", label: "Bi-Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "move-in", label: "Move-In Cleaning" },
  { value: "move-out", label: "Move-Out Cleaning" },
  { value: "deep-clean", label: "Deep Cleaning" },
];

export const INQUIRY_INTERESTS = [
  { value: "buying", label: "Buying a Property" },
  { value: "selling", label: "Selling a Property" },
  { value: "development", label: "Property Development" },
  { value: "tokenization", label: "Tokenization" },
  { value: "cleaning", label: "Cleaning Services" },
];

export const formatPrice = (price: string | number): string => {
  const numPrice = typeof price === "string" ? parseFloat(price) : price;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numPrice);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat("en-US").format(num);
};
