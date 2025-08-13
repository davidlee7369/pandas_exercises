-- CreateTable
CREATE TABLE "Franchise" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "sector" TEXT NOT NULL,
    "subSector" TEXT,
    "foundedYear" INTEGER,
    "franchisingSince" INTEGER,
    "headquartersCity" TEXT,
    "headquartersState" TEXT,
    "website" TEXT,
    "phone" TEXT,
    "description" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "FranchiseYearStat" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "franchiseId" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "unitsTotal" INTEGER,
    "unitsFranchised" INTEGER,
    "unitsCompanyOwned" INTEGER,
    "openings" INTEGER,
    "closures" INTEGER,
    "initialInvestmentLowUsd" INTEGER,
    "initialInvestmentHighUsd" INTEGER,
    "franchiseFeeLowUsd" INTEGER,
    "franchiseFeeHighUsd" INTEGER,
    "royaltyFeePercent" REAL,
    "adFeePercent" REAL,
    "otherFeeNotes" TEXT,
    "avgRevenueUsd" INTEGER,
    "avgProfitMarginPercent" REAL,
    "item19Provided" BOOLEAN,
    "employeeCountAvg" INTEGER,
    "territorySizeDescription" TEXT,
    "trainingHoursPreOpening" INTEGER,
    "trainingHoursOngoing" INTEGER,
    "contractTermYears" INTEGER,
    "renewalFeeUsd" INTEGER,
    "netWorthRequirementUsd" INTEGER,
    "liquidCapitalRequirementUsd" INTEGER,
    "vetFranDiscountPercent" REAL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "FranchiseYearStat_franchiseId_fkey" FOREIGN KEY ("franchiseId") REFERENCES "Franchise" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "FranchiseLocation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "franchiseId" TEXT NOT NULL,
    "address" TEXT,
    "city" TEXT,
    "state" TEXT,
    "zip" TEXT,
    "latitude" REAL,
    "longitude" REAL,
    "openedYear" INTEGER,
    "closedYear" INTEGER,
    CONSTRAINT "FranchiseLocation_franchiseId_fkey" FOREIGN KEY ("franchiseId") REFERENCES "Franchise" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Source" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "franchiseId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "year" INTEGER,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Source_franchiseId_fkey" FOREIGN KEY ("franchiseId") REFERENCES "Franchise" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Franchise_name_key" ON "Franchise"("name");

-- CreateIndex
CREATE UNIQUE INDEX "FranchiseYearStat_franchiseId_year_key" ON "FranchiseYearStat"("franchiseId", "year");
