import { users } from "@/data/mock";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  await new Promise((resolve) => setTimeout(resolve, 400));

  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search")?.toLowerCase() ?? "";
  const role = searchParams.get("role");
  const status = searchParams.get("status");

  let filtered = [...users];

  if (search) {
    filtered = filtered.filter(
      (u) =>
        u.name.toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search) ||
        u.id.toLowerCase().includes(search)
    );
  }

  if (role && role !== "all") {
    filtered = filtered.filter((u) => u.role === role);
  }

  if (status && status !== "all") {
    filtered = filtered.filter((u) => u.status === status);
  }

  return NextResponse.json({
    users: filtered,
    total: filtered.length,
  });
}
