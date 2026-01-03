export interface ExchangeRateState {
  rate: number;          // 1 USD = rate INR
  lastUpdated: string;
  loading: boolean;
  error: string | null;
}
