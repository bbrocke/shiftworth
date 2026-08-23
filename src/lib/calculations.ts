import type {
  CalculatorInputs,
  CalculatorResults,
  JobInputs,
} from "@/types/calculator";

const WEEKS_PER_MONTH = 52 / 12;

function monthlyGross(job: JobInputs) {
  return job.hourlyRate * job.weeklyHours * WEEKS_PER_MONTH;
}

export function calculateShiftWorth(
  inputs: CalculatorInputs,
): CalculatorResults {
  const takeHomeRate = Math.min(1, Math.max(0, 1 - inputs.taxRate / 100));
  const currentMonthlyNet = monthlyGross(inputs.currentJob) * takeHomeRate;
  const secondJobMonthlyNet = monthlyGross(inputs.secondJob) * takeHomeRate;
  const secondJobUsableIncome =
    secondJobMonthlyNet - inputs.monthlyWorkCosts;
  const combinedMonthlyIncome = currentMonthlyNet + secondJobUsableIncome;

  return {
    currentMonthlyNet,
    secondJobMonthlyNet,
    secondJobUsableIncome,
    combinedMonthlyIncome,
    monthlySurplus: combinedMonthlyIncome - inputs.monthlyEssentials,
    totalWeeklyHours:
      inputs.currentJob.weeklyHours + inputs.secondJob.weeklyHours,
  };
}
