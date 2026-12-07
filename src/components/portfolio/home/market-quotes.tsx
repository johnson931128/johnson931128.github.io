"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { ClosingQuote } from "@/lib/taiwan-quotes";
import styles from "./portfolio.module.css";

async function closingQuote(symbol: string, signal: AbortSignal): Promise<ClosingQuote> {
  const now = new Date();
  const [year, month] = new Intl.DateTimeFormat("sv-SE", {
    year: "numeric", month: "2-digit", timeZone: "Asia/Taipei",
  }).format(now).split("-").map(Number);
  const previous = new Date(Date.UTC(year, month - 2, 1));

  for (const date of [
    `${year}${String(month).padStart(2, "0")}01`,
    previous.toISOString().slice(0, 10).replaceAll("-", ""),
  ]) {
    const params = new URLSearchParams({ stockNo: symbol, date, response: "json" });
    const response = await fetch(`https://www.twse.com.tw/rwd/zh/afterTrading/STOCK_DAY?${params}`, { signal });
    if (!response.ok) throw new Error("TWSE request failed");
    const data: { fields?: string[]; data?: string[][] } = await response.json();
    const priceIndex = data.fields?.indexOf("收盤價") ?? -1;
    if (priceIndex < 0) continue;
    for (const row of (data.data ?? []).toReversed()) {
      const rawDate = row[0];
      const price = Number(row[priceIndex]?.replaceAll(",", ""));
      if (/^\d{3}\/\d{2}\/\d{2}$/.test(rawDate) && price > 0 && Number.isFinite(price)) {
        const [roc, mm, dd] = rawDate.split("/");
        return { date: `${Number(roc) + 1911}-${mm}-${dd}`, price };
      }
    }
  }
  throw new Error("No closing data");
}

export default function MarketQuotes({ taiwan, us, initialQuotes }: {
  taiwan: string[];
  us: string[];
  initialQuotes: Record<string, ClosingQuote>;
}) {
  const [open, setOpen] = useState(false);
  const [widgetMounted, setWidgetMounted] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [quotes, setQuotes] = useState<Record<string, ClosingQuote | null>>(initialQuotes);
  const [refreshStatus, setRefreshStatus] = useState("");
  const [widgetFailed, setWidgetFailed] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    async function update() {
      setRefreshStatus("Checking for newer closing prices…");
      const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]);
      const next = await Promise.all(taiwan.map(async (symbol) => {
        try { return [symbol, await closingQuote(symbol, signal)] as const; }
        catch { return [symbol, null] as const; }
      }));
      if (!controller.signal.aborted) {
        setQuotes((current) => {
          const updated = { ...current };
          for (const [symbol, quote] of next) {
            if (quote && quote.date >= (current[symbol]?.date ?? "")) updated[symbol] = quote;
            else if (!current[symbol]) updated[symbol] = null;
          }
          return updated;
        });
        setRefreshStatus(next.some(([, quote]) => !quote) ? "Some prices could not refresh. Check the listed trading dates." : "Prices checked.");
      }
    }
    void update();
    return () => controller.abort();
  }, [open, refresh, taiwan]);

  useEffect(() => {
    const container = widgetRef.current;
    if (!widgetMounted || !container) return;
    const target = document.createElement("div");
    target.className = "tradingview-widget-container__widget";
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-tickers.js";
    script.async = true;
    script.text = JSON.stringify({
      symbols: us.map((ticker) => ({ proName: `NASDAQ:${ticker}`, title: ticker })),
      colorTheme: "light", locale: "en", isTransparent: true, showSymbolLogo: false,
    });
    script.onerror = () => setWidgetFailed(true);
    container.replaceChildren(target, script);
    return () => container.replaceChildren();
  }, [widgetMounted, us]);

  return (
    <details className={styles.quotes} onToggle={(event) => {
      const expanded = event.currentTarget.open;
      setOpen(expanded);
      if (expanded) setWidgetMounted(true);
    }}>
      <summary>Market quotes <ChevronDown size={17} aria-hidden /></summary>
      <div className={styles.disclosureClip}>
        <div className={styles.quoteBody}>
          <div className={styles.quoteHeader}>
            <h4>Taiwan · Latest close</h4>
            <button type="button" className={styles.cardLink} onClick={() => setRefresh((count) => count + 1)}>Refresh prices</button>
          </div>
          <p role="status" className={styles.quoteStatus}>{refreshStatus}</p>
          <ul className={styles.priceList}>{taiwan.map((symbol) => {
            const quote = quotes[symbol];
            return <li key={symbol}>
              <strong>{symbol}</strong>
              {quote ? <><span>{quote.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span><time dateTime={quote.date}>{quote.date}</time></> :
                <span role="status">{quotes[symbol] === null ? "Unavailable" : "Loading…"}</span>}
            </li>;
          })}</ul>
          <a className={styles.cardLink} href="https://mis.twse.com.tw/stock/index.jsp">TWSE live market <ArrowUpRight size={15} aria-hidden /></a>
          <h4>United States · Delayed prices</h4>
          {widgetMounted && <div className={styles.quoteWidget}>
            <div ref={widgetRef} className="tradingview-widget-container" />
            {widgetFailed && <p>Embedded quotes unavailable. Open a symbol below.</p>}
          </div>}
          <p>U.S. price data by <a className={styles.cardLink} href="https://www.tradingview.com/">TradingView</a>.</p>
          <noscript><p>JavaScript is required for embedded quotes. Market links are available below.</p></noscript>
          <div className={styles.quoteLinks}>{us.map((symbol) =>
            <a key={symbol} className={styles.cardLink} href={`https://www.tradingview.com/symbols/NASDAQ-${symbol}/`}>{symbol} price <ArrowUpRight size={15} aria-hidden /></a>)}
          </div>
        </div>
      </div>
    </details>
  );
}
