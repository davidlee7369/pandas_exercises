/*
  Warnings:

  - Added the required column `slug` to the `Franchise` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Franchise" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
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
INSERT INTO "new_Franchise" ("createdAt", "description", "foundedYear", "franchisingSince", "headquartersCity", "headquartersState", "id", "name", "phone", "sector", "subSector", "updatedAt", "website") SELECT "createdAt", "description", "foundedYear", "franchisingSince", "headquartersCity", "headquartersState", "id", "name", "phone", "sector", "subSector", "updatedAt", "website" FROM "Franchise";
DROP TABLE "Franchise";
ALTER TABLE "new_Franchise" RENAME TO "Franchise";
CREATE UNIQUE INDEX "Franchise_slug_key" ON "Franchise"("slug");
CREATE UNIQUE INDEX "Franchise_name_key" ON "Franchise"("name");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
