export interface EmiInput {
  principal: number
  annualRate: number
  months: number
}

export interface EmiResult {
  emi: number
  totalInterest: number
  totalPayment: number
}

// Standard reducing-balance EMI formula.
// E = P * r * (1 + r)^n / ((1 + r)^n - 1), where r is the monthly rate.
export function calculateEmi({ principal, annualRate, months }: EmiInput): EmiResult {
  const r = annualRate / 12 / 100
  if (r === 0) {
    const emi = principal / months
    return { emi, totalInterest: 0, totalPayment: principal }
  }
  const pow = Math.pow(1 + r, months)
  const emi = (principal * r * pow) / (pow - 1)
  const totalPayment = emi * months
  return {
    emi,
    totalInterest: totalPayment - principal,
    totalPayment,
  }
}

export interface FieldErrors {
  principal?: string
  annualRate?: string
  months?: string
}

export function validate(input: EmiInput): FieldErrors {
  const errors: FieldErrors = {}
  if (!Number.isFinite(input.principal) || input.principal <= 0) {
    errors.principal = "Loan amount must be greater than 0."
  } else if (input.principal > 100_000_000) {
    errors.principal = "Loan amount looks too large (max 10 crore)."
  }
  if (!Number.isFinite(input.annualRate) || input.annualRate < 0) {
    errors.annualRate = "Interest rate cannot be negative."
  } else if (input.annualRate > 50) {
    errors.annualRate = "Interest rate looks too high (max 50%)."
  }
  if (!Number.isFinite(input.months) || !Number.isInteger(input.months) || input.months < 1) {
    errors.months = "Tenure must be at least 1 month."
  } else if (input.months > 480) {
    errors.months = "Tenure looks too long (max 480 months / 40 years)."
  }
  return errors
}

export function formatINR(value: number): string {
  return "₹" + Math.round(value).toLocaleString("en-IN")
}
