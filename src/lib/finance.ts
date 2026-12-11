export const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export const emiExample = { amount: 100_000, rate: 8.34, terms: [12, 24, 36] } as const;

export function calculateEmi(principal: number, annualRate: number, months: number) {
  if (!Number.isFinite(principal) || !Number.isFinite(annualRate) || !Number.isSafeInteger(months) || principal < 0 || annualRate < 0 || months < 1) return null;
  const monthlyRate = annualRate / 1200;
  const emi = monthlyRate === 0 ? principal / months : principal * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate));
  const total = emi * months;
  return Number.isFinite(total) ? { emi, total, interest: Math.max(0, total - principal) } : null;
}
