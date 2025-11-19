export interface FinancialInputs {
  currentAge: number;
  retirementAge: number;
  currentNetWorth: number;
  monthlyContribution: number;
  annualReturnRate: number; // in percent, e.g., 7 for 7%
  targetFireAmount: number;
}

export interface YearlyProjection {
  age: number;
  year: number;
  netWorth: number;
  coastThreshold: number; // The amount needed at this age to coast to target by retirement
  totalContributions: number;
  interestEarned: number;
  isCoastAchieved: boolean;
}

export interface SimulationResult {
  data: YearlyProjection[];
  coastReachedAge: number | null;
  coastReachedYear: number | null;
  projectedRetirementNetWorth: number;
}

export interface AcceleratorOption {
  id: string;
  label: string;
  description: string;
  impactDescription: string;
  apply: (inputs: FinancialInputs) => FinancialInputs;
}
