export interface Time {
  updated: string;
  updatedISO: string;
  updateduk: string;
}

export interface Coin {
  code: string;
  symbol: string;
  rate: string;
  description: string;
  rate_float: number; // Changed from string to number
}

export interface BPI {
  USD: Coin;
  GBP: Coin;
  EUR: Coin;
}

export interface FetchCoin {
  time: Time;
  disclaimer: string;
  chartName: string;
  bpi: BPI;
}