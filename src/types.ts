export interface TaxBracket {
  id: number;
  label: string;
  min: number;
  max: number | null;
  rate: number;
}

export interface BracketCalculation {
  bracket: TaxBracket;
  taxableAmount: number;
  tax: number;
}

export interface TaxCalculationResult {
  netProfit: number;
  totalTax: number;
  netProfitAfterTax: number;
  effectiveTaxRate: number;
  breakdown: BracketCalculation[];
}
