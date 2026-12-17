import type { FeatureFlag, ServicePackage } from "@/types/business";

const essential: FeatureFlag[] = ["menuEnabled", "galleryEnabled"];
const commerce: FeatureFlag[] = [...essential, "cartEnabled", "checkoutEnabled", "pickupEnabled", "deliveryEnabled"];
const pro: FeatureFlag[] = [...commerce, "bookingEnabled", "cateringEnabled", "eventsEnabled", "customerAccountsEnabled", "analyticsEnabled"];

export const packageFeatures: Record<ServicePackage, FeatureFlag[]> = {
  ESSENTIAL: essential,
  COMMERCE: commerce,
  HOSPITALITY_PRO: pro,
};

export function featuresForPackage(servicePackage: ServicePackage): Record<FeatureFlag, boolean> {
  const enabled = new Set(packageFeatures[servicePackage]);
  return {
    menuEnabled: enabled.has("menuEnabled"),
    cartEnabled: enabled.has("cartEnabled"),
    checkoutEnabled: enabled.has("checkoutEnabled"),
    bookingEnabled: enabled.has("bookingEnabled"),
    deliveryEnabled: enabled.has("deliveryEnabled"),
    pickupEnabled: enabled.has("pickupEnabled"),
    cateringEnabled: enabled.has("cateringEnabled"),
    eventsEnabled: enabled.has("eventsEnabled"),
    galleryEnabled: enabled.has("galleryEnabled"),
    customerAccountsEnabled: enabled.has("customerAccountsEnabled"),
    loyaltyEnabled: false,
    analyticsEnabled: enabled.has("analyticsEnabled"),
  };
}
