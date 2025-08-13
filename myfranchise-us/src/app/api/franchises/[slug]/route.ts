import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const segments = url.pathname.split("/").filter(Boolean);
  const slug = segments[segments.length - 1] ?? "";

  const item = await prisma.franchise.findUnique({
    where: { slug },
    include: {
      stats: { orderBy: { year: "asc" } },
      locations: true,
      sources: true,
    },
  });
  if (!item) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(item);
}