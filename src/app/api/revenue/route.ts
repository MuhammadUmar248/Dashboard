import { categorySales, revenueData } from "@/data/mock";
import { NextResponse } from "next/server";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 350));

  return NextResponse.json({
    revenue: revenueData,
    categories: categorySales,
  });
}
