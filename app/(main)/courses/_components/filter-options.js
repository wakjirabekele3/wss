// Single source of truth for filter options.
// Previously these lived only in FilterCourseMobile, which is why
// page.jsx threw "CATEGORY_OPTIONS is not defined".

export const CATEGORY_OPTIONS = [
  { label: "Design", value: "design" },
  { label: "Development", value: "development" },
  { label: "Marketing", value: "marketing" },
  { label: "IT & Software", value: "it-software" },
  { label: "Personal Development", value: "personal-development" },
  { label: "Business", value: "business" },
  { label: "Photography", value: "photography" },
  { label: "Music", value: "music" },
];

export const PRICE_OPTIONS = [
  { label: "Free", value: "free" },
  { label: "Paid", value: "paid" },
];

export const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Price: low to high", value: "price-asc" },
  { label: "Price: high to low", value: "price-desc" },
  { label: "Title: A to Z", value: "title" },
];

export const getOptionLabel = (options, value) =>
  options.find((o) => o.value === value)?.label ?? value;