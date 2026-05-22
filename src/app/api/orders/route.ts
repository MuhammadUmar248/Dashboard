import { orders } from "@/data/mock";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  await new Promise((resolve) => setTimeout(resolve, 400));

  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search")?.toLowerCase() ?? "";
  const status = searchParams.get("status");

  let filtered = [...orders];

  if (search) {
    filtered = filtered.filter(
      (o) =>
        o.customer.toLowerCase().includes(search) ||
        o.product.toLowerCase().includes(search) ||
        o.id.toLowerCase().includes(search)
    );
  }

  if (status && status !== "all") {
    filtered = filtered.filter((o) => o.status === status);
  }

  return NextResponse.json({
    orders: filtered,
    total: filtered.length,
  });
}
