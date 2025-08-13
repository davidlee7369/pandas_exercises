import { PrismaClient } from "@/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  await prisma.source.deleteMany();
  await prisma.franchiseYearStat.deleteMany();
  await prisma.franchiseLocation.deleteMany();
  await prisma.franchise.deleteMany();

  const nowYear = new Date().getFullYear();

  await prisma.franchise.create({
    data: {
      slug: "mcdonalds",
      name: "McDonald's",
      sector: "Food",
      subSector: "Quick Service Restaurant",
      website: "https://www.mcdonalds.com",
      stats: {
        create: [
          { year: nowYear - 2, unitsTotal: 13200, initialInvestmentLowUsd: 1097000, initialInvestmentHighUsd: 2452000, franchiseFeeLowUsd: 50000, franchiseFeeHighUsd: 50000, royaltyFeePercent: 4.0 },
          { year: nowYear - 1, unitsTotal: 13300, initialInvestmentLowUsd: 1100000, initialInvestmentHighUsd: 2500000, franchiseFeeLowUsd: 50000, franchiseFeeHighUsd: 50000, royaltyFeePercent: 4.0 },
        ],
      },
      sources: {
        create: [{ title: "Company website", url: "https://www.mcdonalds.com", type: "WEBSITE", year: nowYear - 1 }],
      },
    },
  });

  await prisma.franchise.create({
    data: {
      slug: "subway",
      name: "Subway",
      sector: "Food",
      subSector: "Quick Service Restaurant",
      website: "https://www.subway.com",
      stats: {
        create: [
          { year: nowYear - 2, unitsTotal: 20500, initialInvestmentLowUsd: 207050, initialInvestmentHighUsd: 476900, franchiseFeeLowUsd: 15000, franchiseFeeHighUsd: 15000, royaltyFeePercent: 8.0 },
          { year: nowYear - 1, unitsTotal: 21000, initialInvestmentLowUsd: 200000, initialInvestmentHighUsd: 500000, franchiseFeeLowUsd: 15000, franchiseFeeHighUsd: 15000, royaltyFeePercent: 8.0 },
        ],
      },
      sources: {
        create: [{ title: "Press release", url: "https://www.subway.com", type: "NEWS", year: nowYear - 1 }],
      },
    },
  });

  console.log("Seeded example franchises");
}

main().finally(async () => {
  await prisma.$disconnect();
});