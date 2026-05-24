import { TaxBracket, BracketCalculation, TaxCalculationResult } from "./types";

export const EGYPT_TAX_BRACKETS_2025: TaxBracket[] = [
  { id: 1, label: "الشريحة الأولى (من 1 إلى 40,000 ج.م)", min: 0, max: 40000, rate: 0.0 },
  { id: 2, label: "الشريحة الثانية (من 40,001 إلى 55,000 ج.م)", min: 40000, max: 55000, rate: 0.10 },
  { id: 3, label: "الشريحة الثالثة (من 55,001 إلى 70,000 ج.م)", min: 55000, max: 70000, rate: 0.15 },
  { id: 4, label: "الشريحة الرابعة (من 70,001 إلى 200,000 ج.م)", min: 70000, max: 200000, rate: 0.20 },
  { id: 5, label: "الشريحة الخامسة (من 200,001 إلى 400,000 ج.م)", min: 200000, max: 400000, rate: 0.225 },
  { id: 6, label: "الشريحة السادسة (من 400,001 إلى 1,200,000 ج.م)", min: 400000, max: 1200000, rate: 0.25 },
  { id: 7, label: "الشريحة السابعة (أكثر من 1,200,000 ج.م)", min: 1200000, max: null, rate: 0.275 }
];

export function calculateTax(netProfit: number): TaxCalculationResult {
  if (netProfit < 0 || isNaN(netProfit)) {
    netProfit = 0;
  }

  const A1 = netProfit;
  let totalTax = 0;

  // Calculate totalTax according to the strict Excel formula:
  if (A1 > 1200000) {
    totalTax = 300000 + ((A1 - 1200000) * 0.275);
  } else if (A1 > 900000) {
    totalTax = 90000 + ((A1 - 400000) * 0.25);
  } else if (A1 > 800000) {
    totalTax = 85000 + ((A1 - 400000) * 0.25);
  } else if (A1 > 700000) {
    totalTax = 81500 + ((A1 - 400000) * 0.25);
  } else if (A1 > 600000) {
    totalTax = 78750 + ((A1 - 400000) * 0.25);
  } else if (A1 > 400000) {
    totalTax = 74750 + ((A1 - 400000) * 0.25);
  } else if (A1 > 200000) {
    totalTax = 29750 + ((A1 - 200000) * 0.225);
  } else if (A1 > 70000) {
    totalTax = 3750 + ((A1 - 70000) * 0.2);
  } else if (A1 > 55000) {
    totalTax = 1500 + ((A1 - 55000) * 0.15);
  } else if (A1 > 40000) {
    totalTax = (A1 - 40000) * 0.1;
  } else {
    totalTax = 0;
  }

  // Now formulate the breakdown for each bracket
  const breakdown: BracketCalculation[] = [];
  
  const getBracketValue = (bracketId: number): { taxableAmount: number; tax: number } => {
    let taxableAmount = 0;
    let tax = 0;

    if (A1 > 1200000) {
      if (bracketId === 1) { taxableAmount = 40000; tax = 0; }
      else if (bracketId === 2) { taxableAmount = 15000; tax = 1500; }
      else if (bracketId === 3) { taxableAmount = 15000; tax = 2250; }
      else if (bracketId === 4) { taxableAmount = 130000; tax = 26000; }
      else if (bracketId === 5) { taxableAmount = 200000; tax = 45000; }
      else if (bracketId === 6) { taxableAmount = 800000; tax = 225250; }
      else if (bracketId === 7) { taxableAmount = A1 - 1200000; tax = (A1 - 1200000) * 0.275; }
    } else if (A1 > 900000) {
      if (bracketId === 1) { taxableAmount = 40000; tax = 0; }
      else if (bracketId === 2) { taxableAmount = 15000; tax = 1500; }
      else if (bracketId === 3) { taxableAmount = 15000; tax = 2250; }
      else if (bracketId === 4) { taxableAmount = 130000; tax = 26000; }
      else if (bracketId === 5) { taxableAmount = 200000; tax = 60250; }
      else if (bracketId === 6) { taxableAmount = A1 - 400000; tax = (A1 - 400000) * 0.25; }
    } else if (A1 > 800000) {
      if (bracketId === 1) { taxableAmount = 40000; tax = 0; }
      else if (bracketId === 2) { taxableAmount = 15000; tax = 1500; }
      else if (bracketId === 3) { taxableAmount = 15000; tax = 2250; }
      else if (bracketId === 4) { taxableAmount = 130000; tax = 26000; }
      else if (bracketId === 5) { taxableAmount = 200000; tax = 55250; }
      else if (bracketId === 6) { taxableAmount = A1 - 400000; tax = (A1 - 400000) * 0.25; }
    } else if (A1 > 700000) {
      if (bracketId === 1) { taxableAmount = 40000; tax = 0; }
      else if (bracketId === 2) { taxableAmount = 15000; tax = 1500; }
      else if (bracketId === 3) { taxableAmount = 15000; tax = 2250; }
      else if (bracketId === 4) { taxableAmount = 130000; tax = 26000; }
      else if (bracketId === 5) { taxableAmount = 200000; tax = 51750; }
      else if (bracketId === 6) { taxableAmount = A1 - 400000; tax = (A1 - 400000) * 0.25; }
    } else if (A1 > 600000) {
      if (bracketId === 1) { taxableAmount = 40000; tax = 0; }
      else if (bracketId === 2) { taxableAmount = 15000; tax = 1500; }
      else if (bracketId === 3) { taxableAmount = 15000; tax = 2250; }
      else if (bracketId === 4) { taxableAmount = 130000; tax = 26000; }
      else if (bracketId === 5) { taxableAmount = 200000; tax = 49000; }
      else if (bracketId === 6) { taxableAmount = A1 - 400000; tax = (A1 - 400000) * 0.25; }
    } else if (A1 > 400000) {
      if (bracketId === 1) { taxableAmount = 40000; tax = 0; }
      else if (bracketId === 2) { taxableAmount = 15000; tax = 1500; }
      else if (bracketId === 3) { taxableAmount = 15000; tax = 2250; }
      else if (bracketId === 4) { taxableAmount = 130000; tax = 26000; }
      else if (bracketId === 5) { taxableAmount = 200000; tax = 45000; }
      else if (bracketId === 6) { taxableAmount = A1 - 400000; tax = (A1 - 400000) * 0.25; }
    } else if (A1 > 200000) {
      if (bracketId === 1) { taxableAmount = 40000; tax = 0; }
      else if (bracketId === 2) { taxableAmount = 15000; tax = 1500; }
      else if (bracketId === 3) { taxableAmount = 15000; tax = 2250; }
      else if (bracketId === 4) { taxableAmount = 130000; tax = 26000; }
      else if (bracketId === 5) { taxableAmount = A1 - 200000; tax = (A1 - 200000) * 0.225; }
    } else if (A1 > 70000) {
      if (bracketId === 1) { taxableAmount = 40000; tax = 0; }
      else if (bracketId === 2) { taxableAmount = 15000; tax = 1500; }
      else if (bracketId === 3) { taxableAmount = 15000; tax = 2250; }
      else if (bracketId === 4) { taxableAmount = A1 - 70000; tax = (A1 - 70000) * 0.2; }
    } else if (A1 > 55000) {
      if (bracketId === 1) { taxableAmount = 40000; tax = 0; }
      else if (bracketId === 2) { taxableAmount = 15000; tax = 1500; }
      else if (bracketId === 3) { taxableAmount = A1 - 55000; tax = (A1 - 55000) * 0.15; }
    } else if (A1 > 40000) {
      if (bracketId === 1) { taxableAmount = 40000; tax = 0; }
      else if (bracketId === 2) { taxableAmount = A1 - 40000; tax = (A1 - 40000) * 0.1; }
    } else {
      if (bracketId === 1) { taxableAmount = A1; tax = 0; }
    }

    return { taxableAmount, tax };
  };

  for (const bracket of EGYPT_TAX_BRACKETS_2025) {
    const { taxableAmount, tax } = getBracketValue(bracket.id);
    breakdown.push({
      bracket,
      taxableAmount,
      tax
    });
  }

  const netProfitAfterTax = netProfit - totalTax;
  const effectiveTaxRate = netProfit > 0 ? (totalTax / netProfit) * 100 : 0;

  return {
    netProfit,
    totalTax,
    netProfitAfterTax,
    effectiveTaxRate,
    breakdown
  };
}

/**
 * Formats numbers into a clean currency format
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("ar-EG", {
    style: "decimal",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0
  }).format(amount);
}

/**
 * Formats numbers to percentage
 */
export function formatPercentage(rate: number): string {
  return new Intl.NumberFormat("ar-EG", {
    style: "decimal",
    maximumFractionDigits: 2
  }).format(rate) + "%";
}

/**
 * Generates the clean, Arabic text report specified by the user requirements
 */
export function generateArabicReportText(result: TaxCalculationResult): string {
  const roundedProfit = result.netProfit;
  const roundedTax = result.totalTax;
  const roundedNet = result.netProfitAfterTax;

  // Let's build description of bracket calculation
  const lines: string[] = [];
  lines.push(`- الوعاء الخاضع للضريبة: ${formatCurrency(roundedProfit)} جنيه`);
  
  const detailParts: string[] = [];
  for (const calc of result.breakdown) {
    if (calc.taxableAmount > 0) {
      const ratePercent = calc.bracket.rate * 100;
      detailParts.push(
        `الشريحة المطبق عليها ${ratePercent}% بوعاء ${formatCurrency(calc.taxableAmount)} جنيه (الضريبة: ${formatCurrency(calc.tax)} جنيه)`
      );
    }
  }

  if (detailParts.length === 0) {
    detailParts.push("لا توجد ضريبة مستحقة (الدخل بالكامل يقع في الشريحة المعفاة)");
  }

  lines.push(`- تفصيل حساب الشرائح: ${detailParts.join(" + ")}`);
  lines.push(`- إجمالي الضريبة المستحقة: ${formatCurrency(roundedTax)} جنيه`);
  lines.push(`- صافي الربح بعد الضريبة: ${formatCurrency(roundedNet)} جنيه`);

  return lines.join("\n");
}
