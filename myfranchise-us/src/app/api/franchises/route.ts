import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = (searchParams.get("query") ?? "").trim();

  if (!query) {
    return NextResponse.json([], { status: 200 });
  }

  const items = await prisma.franchise.findMany({
    where: {
      OR: [
        { name: { contains: query } },
        { sector: { contains: query } },
        { subSector: { contains: query } },
      ],
    },
    orderBy: { name: "asc" },
    take: 25,
    select: {
      id: true,
      slug: true,
      name: true,
      sector: true,
      subSector: true,
      stats: {
        orderBy: { year: "desc" },
        take: 1,
        select: {
          initialInvestmentLowUsd: true,
          initialInvestmentHighUsd: true,
        },
      },
    },
  });

  const mapped = items.map((i) => ({
    id: i.id,
    slug: i.slug,
    name: i.name,
    sector: i.sector,
    subSector: i.subSector,
    initialInvestmentLowUsd: i.stats[0]?.initialInvestmentLowUsd ?? null,
    initialInvestmentHighUsd: i.stats[0]?.initialInvestmentHighUsd ?? null,
  }));

  return NextResponse.json(mapped);
}

const createSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  sector: z.string().min(2),
  subSector: z.string().optional(),
  initialInvestmentLowUsd: z.number().int().nonnegative().optional(),
  initialInvestmentHighUsd: z.number().int().nonnegative().optional(),
});

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parse = createSchema.safeParse(json);
  if (!parse.success) {
    return NextResponse.json({ message: "Invalid payload", issues: parse.error.issues }, { status: 400 });
  }

  const { name, slug, sector, subSector, initialInvestmentLowUsd, initialInvestmentHighUsd } = parse.data;

  const created = await prisma.franchise.create({
    data: {
      name,
      slug,
      sector,
      subSector: subSector || null,
      stats: initialInvestmentLowUsd || initialInvestmentHighUsd ? {
        create: [{
          year: new Date().getFullYear(),
          initialInvestmentLowUsd: initialInvestmentLowUsd ?? null,
          initialInvestmentHighUsd: initialInvestmentHighUsd ?? null,
        }],
      } : undefined,
      sources: {
        create: [{
          title: "Manually added",
          url: "",
          type: "OTHER",
          year: new Date().getFullYear(),
        }],
      },
    },
    include: { stats: true },
  });

  return NextResponse.json(created, { status: 201 });
}