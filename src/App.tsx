import { useMemo, useState } from "react"
import "./App.css"
import { calculateEmi, formatINR, validate } from "./lib/emi"

function parseNumber(raw: string): number {
  if (raw.trim() === "") return NaN
  return Number(raw)
}

export default function App() {
  const [amount, setAmount] = useState("500000")
  const [rate, setRate] = useState("10.5")
  const [tenure, setTenure] = useState("36")

  const input = useMemo(
    () => ({
      principal: parseNumber(amount),
      annualRate: parseNumber(rate),
      months: parseNumber(tenure),
    }),
    [amount, rate, tenure]
  )

  const errors = validate(input)
  const hasErrors = Object.keys(errors).length > 0
  const result = hasErrors ? null : calculateEmi(input)

  const interestShare =
    result && result.totalPayment > 0
      ? Math.round((result.totalInterest / result.totalPayment) * 100)
      : 0

  return (
    <main className="page">
      <div className="card">
        <h1>Loan EMI Calculator</h1>
        <p className="subtitle">
          Reducing-balance EMI with total interest. All calculations run in
          your browser.
        </p>

        <div className="field">
          <label htmlFor="amount">Loan amount (₹)</label>
          <input
            id="amount"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 500000"
          />
          {errors.principal && <p className="error">{errors.principal}</p>}
        </div>

        <div className="field">
          <label htmlFor="rate">Interest rate (% per year)</label>
          <input
            id="rate"
            inputMode="decimal"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="e.g. 10.5"
          />
          {errors.annualRate && <p className="error">{errors.annualRate}</p>}
        </div>

        <div className="field">
          <label htmlFor="tenure">Tenure (months)</label>
          <input
            id="tenure"
            inputMode="numeric"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            placeholder="e.g. 36"
          />
          {errors.months && <p className="error">{errors.months}</p>}
        </div>

        {result && (
          <section className="results" aria-live="polite">
            <div className="emi">
              <span>Monthly EMI</span>
              <strong>{formatINR(result.emi)}</strong>
            </div>
            <div className="row">
              <span>Total interest</span>
              <strong>{formatINR(result.totalInterest)}</strong>
            </div>
            <div className="row">
              <span>Total payment</span>
              <strong>{formatINR(result.totalPayment)}</strong>
            </div>
            <div
              className="bar"
              role="img"
              aria-label={`Interest is ${interestShare} percent of the total payment`}
            >
              <div
                className="bar-interest"
                style={{ width: `${interestShare}%` }}
              />
            </div>
            <p className="bar-caption">
              Interest makes up {interestShare}% of the total payment.
            </p>
          </section>
        )}
      </div>
    </main>
  )
}
