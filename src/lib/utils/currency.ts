export type SupportedCurrency = "INR" | "USD" | "EUR" | "GBP";

export const SUPPORTED_CURRENCIES: SupportedCurrency[] = ["INR", "USD", "EUR", "GBP"];

export const CURRENCY_INFO: Record<SupportedCurrency, { symbol: string; locale: string; name: string }> = {
  INR: { symbol: "₹", locale: "en-IN", name: "Indian Rupee" },
  USD: { symbol: "$", locale: "en-US", name: "US Dollar" },
  EUR: { symbol: "€", locale: "de-DE", name: "Euro" },
  GBP: { symbol: "£", locale: "en-GB", name: "British Pound" },
};

export function getCurrencySymbol(currency: SupportedCurrency): string {
  return CURRENCY_INFO[currency]?.symbol || currency;
}

export function getCurrencyLocale(currency: SupportedCurrency): string {
  return CURRENCY_INFO[currency]?.locale || "en-US";
}

export function isValidCurrency(currency: string): currency is SupportedCurrency {
  return SUPPORTED_CURRENCIES.includes(currency as SupportedCurrency);
}

export function convertCurrency(amount: number, from: SupportedCurrency, to: SupportedCurrency, rates?: Record<string, number>): number {
  if (from === to) return amount;
  if (!rates) return amount;
  const fromRate = rates[from] || 1;
  const toRate = rates[to] || 1;
  return (amount / fromRate) * toRate;
}

export const DEFAULT_CURRENCY: SupportedCurrency = "INR";