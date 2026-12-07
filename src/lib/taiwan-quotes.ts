export type ClosingQuote = { date: string; price: number };

const snapshotDate = "2026-12-04";
const snapshot: Record<string, ClosingQuote> = {
  "0050": { date: snapshotDate, price: 96.40 },
  "006203": { date: snapshotDate, price: 176.65 },
  "2330": { date: snapshotDate, price: 2260 },
  "2377": { date: snapshotDate, price: 125.50 },
};

export async function getClosingQuotes(symbols: readonly string[]) {
  const quotes = Object.fromEntries(symbols.flatMap((symbol) =>
    snapshot[symbol] ? [[symbol, snapshot[symbol]]] : []));
  try {
    const response = await fetch("https://openapi.twse.com.tw/v1/exchangeReport/STOCK_DAY_ALL", {
      cache: "force-cache", signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return quotes;
    const rows: { Code: string; Date: string; ClosingPrice: string }[] = await response.json();
    for (const row of rows) {
      if (!symbols.includes(row.Code) || !/^\d{7}$/.test(row.Date)) continue;
      const date = `${Number(row.Date.slice(0, 3)) + 1911}-${row.Date.slice(3, 5)}-${row.Date.slice(5)}`;
      const price = Number(row.ClosingPrice?.replaceAll(",", ""));
      if (Number.isFinite(price) && price > 0 && date >= (quotes[row.Code]?.date ?? "")) {
        quotes[row.Code] = { date, price };
      }
    }
  } catch {
    // Keep known closing prices and their original dates during upstream outages.
  }
  return quotes;
}
