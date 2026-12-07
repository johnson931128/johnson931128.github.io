export type Position = {
  ticker: string;
  name: string;
  shares: number;
  average: number;
  cost: number;
  profit: number;
};

export type Market = { currency: "TWD" | "USD"; positions: readonly Position[] };
export const holdingsSnapshot = "2026-12-07";
export const markets: readonly Market[] = [
  { currency: "TWD", positions: [
    { ticker: "0050", name: "元大台灣50", shares: 345, average: 64.78, cost: 22358, profit: 9216 },
    { ticker: "006203", name: "元大MSCI台灣", shares: 12, average: 85.25, cost: 1025, profit: 967 },
    { ticker: "2330", name: "台積電", shares: 3, average: 1003.67, cost: 3014, profit: 3385 },
    { ticker: "2377", name: "微星", shares: 5, average: 144, cost: 721, profit: -111 },
  ] },
  { currency: "USD", positions: [
    { ticker: "AMD", name: "Advanced Micro Devices", shares: 0.17581, average: 569.250896, cost: 100.08, profit: -20.77 },
    { ticker: "NVDA", name: "NVIDIA", shares: 0.6002, average: 166.744419, cost: 100.08, profit: -16.77 },
  ] },
];
