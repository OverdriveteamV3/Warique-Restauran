import { NextResponse } from "next/server";
import { catalogService } from "@/services/catalog/catalog-service";

export async function GET() {
  const [products, categories] = await Promise.all([
    catalogService.listProducts(),
    catalogService.listCategories(),
  ]);
  return NextResponse.json({ products, categories });
}