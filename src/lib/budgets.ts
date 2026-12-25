/**
 * Budget ranges shown on the contact page and the "Start a Project" popup.
 * INR is shown first (most clients are in India); USD is for overseas clients.
 * Kept deliberately low-entry so small businesses don't feel priced out.
 */
export type BudgetCurrency = 'INR' | 'USD';

export const BUDGET_RANGES: Record<BudgetCurrency, string[]> = {
  INR: ['Under ₹15k', '₹15k – ₹40k', '₹40k – ₹1L', '₹1L – ₹3L', '₹3L+', 'Not sure yet'],
  USD: ['Under $500', '$500 – $1.5k', '$1.5k – $5k', '$5k – $15k', '$15k+', 'Not sure yet'],
};
