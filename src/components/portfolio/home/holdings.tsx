import { ArrowUpRight, ChartNoAxesColumnIncreasing } from "lucide-react";
import { holdingsSnapshot, markets } from "@/data/holdings";
import { getClosingQuotes } from "@/lib/taiwan-quotes";
import MarketQuotes from "./market-quotes";
import styles from "./portfolio.module.css";

function amount(value: number, precision: number) {
  return value.toLocaleString("en-US", { minimumFractionDigits: precision, maximumFractionDigits: precision });
}

function profit(value: number, precision: number) {
  return <span className={value < 0 ? styles.loss : styles.gain}>{value > 0 ? "+" : ""}{amount(value, precision)}</span>;
}

export default async function Holdings() {
  const taiwan = markets[0].positions.map(({ ticker }) => ticker);
  const initialQuotes = await getClosingQuotes(taiwan);
  return (
    <section className={styles.holdings} aria-labelledby="holdings-heading">
      <h3 id="holdings-heading"><ChartNoAxesColumnIncreasing aria-hidden />Stock holdings</h3>
      <p>Portfolio snapshot · <time dateTime={holdingsSnapshot}>{holdingsSnapshot}</time> · P/L excludes dividends</p>
      <div className={styles.marketGrid}>{markets.map(({ currency, positions }) => {
        const domestic = currency === "TWD";
        const precision = domestic ? 0 : 2;
        const totals = positions.reduce((acc, item) => ({ cost: acc.cost + item.cost, pnl: acc.pnl + item.profit }), { cost: 0, pnl: 0 });
        return <div key={currency} className={styles.market}>
          <h4>{domestic ? "Taiwan" : "United States"} <span>{currency}</span></h4>
          <dl className={styles.marketTotals}>
            <div><dt>Total cost</dt><dd>{amount(totals.cost, precision)}</dd></div>
            <div><dt>Unrealized P/L</dt><dd>{profit(totals.pnl, precision)}</dd></div>
          </dl>
          <table className={styles.positions} aria-label={`${currency} holdings`}>
            <thead><tr><th scope="col">Symbol</th><th scope="col">Shares</th><th scope="col">Avg. price</th><th scope="col">P/L</th></tr></thead>
            <tbody>{positions.map(({ ticker, name, shares, average, profit: pnl }) => (
              <tr key={ticker}>
                <th scope="row"><strong>{ticker}</strong><span lang={domestic ? "zh-Hant" : undefined}>{name}</span></th>
                <td>{shares.toLocaleString("en-US", { maximumFractionDigits: 8 })}</td>
                <td>{average.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: domestic ? 2 : 6 })}</td>
                <td>{profit(pnl, precision)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>;
      })}</div>
      <MarketQuotes taiwan={taiwan} initialQuotes={initialQuotes} us={markets[1].positions.map(({ ticker }) => ticker)} />
      <p className={styles.quoteSource}>Taiwan closing prices from <a href="https://www.twse.com.tw/zh/trading/historical/stock-day.html">TWSE <ArrowUpRight size={13} aria-hidden /></a>.</p>
    </section>
  );
}
