export type JobInputs = {
  hourlyRate: number;
  weeklyHours: number;
};

export type CalculatorInputs = {
  currentJob: JobInputs;
  secondJob: JobInputs;
  taxRate: number;
  monthlyWorkCosts: number;
  monthlyEssentials: number;
};

export type CalculatorResults = {
  currentMonthlyNet: number;
  secondJobMonthlyNet: number;
  secondJobUsableIncome: number;
  combinedMonthlyIncome: number;
  monthlySurplus: number;
  totalWeeklyHours: number;
};
