import { dashboardMetrics } from "@/data/mock";
import { NextResponse } from "next/server";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return NextResponse.json({
    metrics: dashboardMetrics,
    updatedAt: new Date().toISOString(),
  });
}
