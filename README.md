# Loan EMI Calculator

A small React web component that computes the monthly EMI and total interest for a loan.

Built as the Stage 2 sample task for the Backend Developer application at Credit Samadhaan.

## Live demo

https://rahul-verma28.github.io/emi-calculator/


## What it does

- Inputs: loan amount (₹), annual interest rate (%), tenure (months)
- Output: monthly EMI, total interest, total payment, and an interest share bar
- Input validation with inline error messages:
  - Amount must be greater than 0 and at most 10 crore
  - Interest rate between 0 and 50%
  - Tenure a whole number of months, 1 to 480
  - A 0% rate is handled as a simple principal / months split
- All math runs in the browser; nothing is sent anywhere

## Formula

Reducing-balance EMI:

```
E = P * r * (1 + r)^n / ((1 + r)^n - 1)
```

where `P` is the principal, `r` is the monthly interest rate (annual rate / 12 / 100) and `n` is the tenure in months.

## Tech

- React + TypeScript (Vite)
- Plain CSS, no component library, so the calculation and validation logic stays easy to read
- The EMI math and validation live in `src/lib/emi.ts`, separate from the UI

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
