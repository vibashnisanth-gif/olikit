import { Calculator, TaxInput, TaxOutput, TaxBracketResult } from '../types'

interface BracketDef {
  rate: number
  min: number
  max: number
}

const US_SINGLE: BracketDef[] = [
  { rate: 10, min: 0, max: 11600 },
  { rate: 12, min: 11601, max: 47150 },
  { rate: 22, min: 47151, max: 100525 },
  { rate: 24, min: 100526, max: 191950 },
  { rate: 32, min: 191951, max: 243725 },
  { rate: 35, min: 243726, max: 609350 },
  { rate: 37, min: 609351, max: Infinity },
]

const US_MARRIED: BracketDef[] = [
  { rate: 10, min: 0, max: 23200 },
  { rate: 12, min: 23201, max: 94300 },
  { rate: 22, min: 94301, max: 201050 },
  { rate: 24, min: 201051, max: 383900 },
  { rate: 32, min: 383901, max: 487450 },
  { rate: 35, min: 487451, max: 731200 },
  { rate: 37, min: 731201, max: Infinity },
]

const US_HOH: BracketDef[] = [
  { rate: 10, min: 0, max: 16550 },
  { rate: 12, min: 16551, max: 63100 },
  { rate: 22, min: 63101, max: 100500 },
  { rate: 24, min: 100501, max: 191950 },
  { rate: 32, min: 191951, max: 243700 },
  { rate: 35, min: 243701, max: 609350 },
  { rate: 37, min: 609351, max: Infinity },
]

const UK: BracketDef[] = [
  { rate: 0, min: 0, max: 12570 },
  { rate: 20, min: 12571, max: 50270 },
  { rate: 40, min: 50271, max: 125140 },
  { rate: 45, min: 125141, max: Infinity },
]

const AU: BracketDef[] = [
  { rate: 0, min: 0, max: 18200 },
  { rate: 16, min: 18201, max: 45000 },
  { rate: 30, min: 45001, max: 135000 },
  { rate: 37, min: 135001, max: 190000 },
  { rate: 45, min: 190001, max: Infinity },
]

const CA: BracketDef[] = [
  { rate: 15, min: 0, max: 55867 },
  { rate: 20.5, min: 55868, max: 111733 },
  { rate: 26, min: 111734, max: 173205 },
  { rate: 29, min: 173206, max: 246752 },
  { rate: 33, min: 246753, max: Infinity },
]

const NZ: BracketDef[] = [
  { rate: 10.5, min: 0, max: 14000 },
  { rate: 17.5, min: 14001, max: 48000 },
  { rate: 30, min: 48001, max: 70000 },
  { rate: 33, min: 70001, max: 180000 },
  { rate: 39, min: 180001, max: Infinity },
]

const IN: BracketDef[] = [
  { rate: 0, min: 0, max: 300000 },
  { rate: 5, min: 300001, max: 700000 },
  { rate: 10, min: 700001, max: 1000000 },
  { rate: 15, min: 1000001, max: 1200000 },
  { rate: 20, min: 1200001, max: 1500000 },
  { rate: 30, min: 1500001, max: Infinity },
]

const SG: BracketDef[] = [
  { rate: 0, min: 0, max: 20000 },
  { rate: 2, min: 20001, max: 30000 },
  { rate: 3.5, min: 30001, max: 40000 },
  { rate: 7, min: 40001, max: 80000 },
  { rate: 11.5, min: 80001, max: 120000 },
  { rate: 15, min: 120001, max: 160000 },
  { rate: 18, min: 160001, max: 200000 },
  { rate: 19, min: 200001, max: 240000 },
  { rate: 19.5, min: 240001, max: 320000 },
  { rate: 20, min: 320001, max: 500000 },
  { rate: 22, min: 500001, max: 1000000 },
  { rate: 23, min: 1000001, max: Infinity },
]

function getBrackets(locale: string | undefined, status: 'single' | 'married' | 'headOfHousehold'): BracketDef[] {
  const l = locale ?? 'us'
  switch (l) {
    case 'uk':
      return UK
    case 'au':
      return AU
    case 'ca':
      return CA
    case 'nz':
      return NZ
    case 'in':
      return IN
    case 'sg':
      return SG
    default:
      switch (status) {
        case 'married':
          return US_MARRIED
        case 'headOfHousehold':
          return US_HOH
        default:
          return US_SINGLE
      }
  }
}

function calculatePayrollTax(
  locale: string | undefined,
  annualIncome: number,
  incomeTax: number
): { amount: number; label: string } {
  const l = locale ?? 'us'
  const gross = Math.max(0, annualIncome)

  switch (l) {
    case 'uk': {
      // Employee Class 1 National Insurance (2025/26 thresholds)
      const band1 = Math.max(0, Math.min(gross, 50270) - 12570) * 0.08
      const band2 = Math.max(0, gross - 50270) * 0.02
      return { amount: band1 + band2, label: 'National Insurance (Class 1)' }
    }
    case 'au': {
      // Australian Medicare Levy (2% above low-income threshold)
      const levy = gross > 27222 ? gross * 0.02 : 0
      return { amount: levy, label: 'Medicare Levy (2%)' }
    }
    case 'ca': {
      // CPP (5.95% between $3,500 and $71,300) + EI (1.64% up to $65,700)
      const cpp = Math.max(0, Math.min(gross, 71300) - 3500) * 0.0595
      const ei = Math.min(gross, 65700) * 0.0164
      return { amount: cpp + ei, label: 'CPP & EI Contributions' }
    }
    case 'nz': {
      // ACC Earners' Levy (1.67% up to $152,790)
      const acc = Math.min(gross, 152790) * 0.0167
      return { amount: acc, label: "ACC Earners' Levy (1.67%)" }
    }
    case 'sg': {
      // Employee CPF (≤55 yrs, 20% of OW capped at S$96,000/yr from Jan 2026)
      const cpf = Math.min(gross, 96000) * 0.2
      return { amount: cpf, label: 'Employee CPF (20%)' }
    }
    case 'in': {
      // Health & Education Cess (4% on income tax under New Regime)
      const cess = incomeTax * 0.04
      return { amount: cess, label: 'Health & Education Cess (4%)' }
    }
    default: {
      // US FICA: Social Security (6.2% up to $176,100) + Medicare (1.45%, +0.9% over $200k)
      const ss = Math.min(gross, 176100) * 0.062
      const medicare = gross * 0.0145 + Math.max(0, gross - 200000) * 0.009
      return { amount: ss + medicare, label: 'FICA (Social Security & Medicare)' }
    }
  }
}

export class TaxCalculator implements Calculator<TaxInput, TaxOutput> {
  name = 'Tax Calculator'
  description = 'Calculates national income tax and mandatory employee payroll/social contributions'
  category = 'tax' as const

  calculate(input: TaxInput): TaxOutput {
    const { annualIncome, deductions, filingStatus, locale } = input as TaxInput & { locale?: string }
    const taxableIncome = Math.max(0, annualIncome - deductions)
    const brackets = getBrackets(locale, filingStatus)

    let incomeTax = 0
    let marginalTaxRate = 0
    const bracketResults: TaxBracketResult[] = []

    for (const b of brackets) {
      if (taxableIncome > b.min) {
        const taxableInBracket = Math.min(taxableIncome, b.max) - b.min
        const taxInBracket = taxableInBracket * b.rate / 100
        incomeTax += taxInBracket
        marginalTaxRate = b.rate
        bracketResults.push({
          rate: b.rate,
          from: b.min,
          to: Math.min(taxableIncome, b.max),
          taxInBracket: Math.round(taxInBracket * 100) / 100,
        })
      }
    }

    const payroll = calculatePayrollTax(locale, annualIncome, incomeTax)
    const totalTax = incomeTax + payroll.amount
    const effectiveTaxRate = annualIncome > 0 ? (totalTax / annualIncome) * 100 : 0
    const takeHomePay = Math.max(0, annualIncome - totalTax)

    return {
      grossIncome: annualIncome,
      taxableIncome: Math.round(taxableIncome * 100) / 100,
      totalTax: Math.round(totalTax * 100) / 100,
      incomeTax: Math.round(incomeTax * 100) / 100,
      payrollTax: Math.round(payroll.amount * 100) / 100,
      payrollTaxLabel: payroll.label,
      takeHomePay: Math.round(takeHomePay * 100) / 100,
      effectiveTaxRate: Math.round(effectiveTaxRate * 100) / 100,
      marginalTaxRate,
      brackets: bracketResults,
    }
  }
}
