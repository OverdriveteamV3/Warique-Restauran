import "server-only";
import { notFound } from "next/navigation";
import type { BusinessConfig, FeatureFlag } from "@/types/business";
export function requireFeature(business: BusinessConfig, feature: FeatureFlag) { if (!business.features[feature]) notFound(); }
export function assertApiFeature(business: BusinessConfig, feature: FeatureFlag) { if (!business.features[feature]) throw new Error("FEATURE_DISABLED"); }
