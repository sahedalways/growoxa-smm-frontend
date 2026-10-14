import { platforms } from "./platforms";

// This catalog deliberately derives from the existing illustrative platform
// data. Replace these sample rows with verified provider records before taking
// real orders or publishing live prices.
let nextExampleId = 1;

export const serviceCatalog = Object.entries(platforms).flatMap(
  ([platformKey, platform]) =>
    platform.services.map((service) => ({
      id: `EX-${String(nextExampleId++).padStart(3, "0")}`,
      platformKey,
      platform: platform.name,
      icon: platform.icon,
      name: service.name,
      category: service.type,
      rate: service.rate,
      description: service.description,
    })),
);

export const serviceCatalogCategories = [
  "Audience",
  "Engagement",
  "Views & plays",
];
