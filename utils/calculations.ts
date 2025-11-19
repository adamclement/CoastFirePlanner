import { FinancialInputs, YearlyProjection, SimulationResult } from '../types';

export const calculateProjections = (inputs: FinancialInputs): SimulationResult => {
  const {
    currentAge,
    retirementAge,
    currentNetWorth,
    monthlyContribution,
    annualReturnRate,
    targetFireAmount,
  } = inputs;

  const data: YearlyProjection[] = [];
  const currentYear = new Date().getFullYear();
  
  let runningNetWorth = currentNetWorth;
  let runningTotalContributions = 0;
  let runningInterest = 0;
  let coastReachedAge: number | null = null;
  let coastReachedYear: number | null = null;

  // Convert annual return to monthly for smoother compounding
  const monthlyRate = annualReturnRate / 100 / 12;
  
  // We project from current age up to retirement age + 5 years to show context
  const projectionEndAge = retirementAge + 5;

  for (let age = currentAge; age <= projectionEndAge; age++) {
    const yearsToRetirement = Math.max(0, retirementAge - age);
    
    // Coast Threshold Formula: Target / (1 + r)^t
    // How much do I need TODAY so that with 0 contributions, I hit target at retirement?
    const coastThreshold = targetFireAmount / Math.pow(1 + (annualReturnRate / 100), yearsToRetirement);

    const isCoastAchieved = runningNetWorth >= coastThreshold;

    if (isCoastAchieved && coastReachedAge === null && age <= retirementAge) {
      coastReachedAge = age;
      coastReachedYear = currentYear + (age - currentAge);
    }

    data.push({
      age,
      year: currentYear + (age - currentAge),
      netWorth: Math.round(runningNetWorth),
      coastThreshold: Math.round(coastThreshold),
      totalContributions: Math.round(runningTotalContributions),
      interestEarned: Math.round(runningInterest),
      isCoastAchieved,
    });

    // Stop evolving the simulation loop if we passed the projection end
    if (age === projectionEndAge) break;

    // Calculate growth for the next year
    let yearlyContribution = 0;
    
    // We only contribute if we are under retirement age
    if (age < retirementAge) {
       yearlyContribution = monthlyContribution * 12;
    }

    // Simple compound logic: Start Balance * Growth + Contributions + Interest on Contributions (approx)
    // Using monthly compounding for precision:
    let nextYearBalance = runningNetWorth;
    for(let m=0; m<12; m++) {
        nextYearBalance += (age < retirementAge ? monthlyContribution : 0);
        nextYearBalance *= (1 + monthlyRate);
    }

    const growth = nextYearBalance - runningNetWorth - (age < retirementAge ? yearlyContribution : 0);
    
    runningNetWorth = nextYearBalance;
    runningTotalContributions += (age < retirementAge ? yearlyContribution : 0);
    runningInterest += growth;
  }

  const finalProjection = data.find(d => d.age === retirementAge);

  return {
    data,
    coastReachedAge,
    coastReachedYear,
    projectedRetirementNetWorth: finalProjection ? finalProjection.netWorth : 0,
  };
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(value);
};
