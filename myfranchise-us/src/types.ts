export type Franchise = {
  id: string;
  slug: string;
  name: string;
  sector: string;
  subSector?: string | null;
  initialInvestmentLowUsd?: number | null;
  initialInvestmentHighUsd?: number | null;
};

export type FranchiseDetail = Franchise & {
  website?: string | null;
  phone?: string | null;
  description?: string | null;
  foundedYear?: number | null;
  franchisingSince?: number | null;
  headquartersCity?: string | null;
  headquartersState?: string | null;
  stats: FranchiseYearStat[];
};

export type FranchiseYearStat = {
  id: string;
  year: number;
  unitsTotal?: number | null;
  unitsFranchised?: number | null;
  unitsCompanyOwned?: number | null;
  openings?: number | null;
  closures?: number | null;
  initialInvestmentLowUsd?: number | null;
  initialInvestmentHighUsd?: number | null;
  franchiseFeeLowUsd?: number | null;
  franchiseFeeHighUsd?: number | null;
  royaltyFeePercent?: number | null;
  adFeePercent?: number | null;
  avgRevenueUsd?: number | null;
  avgProfitMarginPercent?: number | null;
};