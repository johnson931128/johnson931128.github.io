"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChartNoAxesColumnIncreasing, RefreshCw } from "lucide-react";
import { holdingsSnapshot, markets, type Position } from "@/data/holdings";
import type { ClosingQuote } from "@/lib/taiwan-quotes";
import GlassSegments from "./glass-segments";
import GlassEffect from "./glass-effect";
import styles from "./portfolio.module.css";

const amount = (value: number, digits = 2) => value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
const signed = (value: number, digits = 2) => (value > 0 ? "+" : "") + amount(value, digits);

async function loadHistory(symbol: string, signal: AbortSignal): Promise<ClosingQuote[]> {
  const [year, month] = new Intl.DateTimeFormat("sv-SE", { year: "numeric", month: "2-digit", timeZone: "Asia/Taipei" }).format(new Date()).split("-").map(Number);
  const dates = [new Date(Date.UTC(year, month - 2, 1)), new Date(Date.UTC(year, month - 1, 1))];
  const results = await Promise.allSettled(dates.map(async date => {
    const params = new URLSearchParams({ stockNo: symbol, date: date.toISOString().slice(0, 10).replaceAll("-", ""), response: "json" });
    const response = await fetch("https://www.twse.com.tw/rwd/zh/afterTrading/STOCK_DAY?" + params, { signal });
    if (!response.ok) throw new Error("TWSE request failed");
    const data: { fields?: string[]; data?: string[][] } = await response.json();
    const index = data.fields?.indexOf("收盤價") ?? -1;
    if (index < 0) return [];
    return (data.data ?? []).flatMap(row => {
      if (!/^\d{3}\/\d{2}\/\d{2}$/.test(row[0])) return [];
      const price = Number(row[index]?.replaceAll(",", ""));
      if (!Number.isFinite(price) || price <= 0) return [];
      const [roc, mm, dd] = row[0].split("/");
      return [{ date: (Number(roc) + 1911) + "-" + mm + "-" + dd, price }];
    });
  }));
  const quotes = results.flatMap(result => result.status === "fulfilled" ? result.value : []);
  const points = [...new Map(quotes.map(quote => [quote.date, quote])).values()].sort((a,b) => a.date.localeCompare(b.date));
  if (!points.length) throw new Error("No historical data");
  return points;
}

function PriceChart({ points }: { points: ClosingQuote[] }) {
  const [hover, setHover] = useState<number | null>(null);
  if (points.length < 2) return <div className={styles.consoleEmpty}>Historical chart unavailable. Last known close remains visible.</div>;
  const low = Math.min(...points.map(p => p.price));
  const high = Math.max(...points.map(p => p.price));
  const pad = Math.max((high-low)*.12, high*.003, .01);
  const min = low-pad, max = high+pad;
  const x = (i: number) => 10+i/(points.length-1)*460;
  const y = (price: number) => 14+(max-price)/(max-min)*116;
  const path = points.map((p,i) => (i ? "L" : "M")+x(i)+" "+y(p.price)).join(" ");
  const activeIndex = hover === null ? points.length-1 : Math.min(hover, points.length-1);
  const active = points[activeIndex];
  const positive = points[points.length-1].price >= points[0].price;
  return <div className={styles.consoleChart}>
    <div className={styles.consoleChartReadout}><time>{active.date}</time><strong>{amount(active.price)} TWD</strong></div>
    <svg viewBox="0 0 530 158" role="img" aria-label={"Closing prices from "+points[0].date+" to "+points[points.length-1].date}
      onPointerMove={event => { const r = event.currentTarget.getBoundingClientRect(); setHover(Math.max(0, Math.min(points.length-1, Math.round(((event.clientX-r.left)/r.width*530-10)/460*(points.length-1))))); }}
      onPointerLeave={() => setHover(null)}>
      <defs><linearGradient id="market-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={positive ? "#b55548" : "#347c62"} stopOpacity=".22"/><stop offset="100%" stopColor="#fff" stopOpacity="0"/></linearGradient></defs>
      {[0,.5,1].map(t => <g key={t}><line x1="10" x2="470" y1={14+t*116} y2={14+t*116} stroke="#dce4ee" strokeDasharray="3 4"/><text x="480" y={18+t*116} fontSize="10" fill="#52637b">{amount(max-t*(max-min), 2)}</text></g>)}
      <path d={path+" L470 130 L10 130 Z"} fill="url(#market-area)"/>
      <path d={path} fill="none" stroke={positive ? "#b55548" : "#347c62"} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round"/>
      <line x1={x(activeIndex)} x2={x(activeIndex)} y1="14" y2="130" stroke="#8497b1" strokeDasharray="3 3"/>
      <circle cx={x(activeIndex)} cy={y(active.price)} r="4" fill="#fff" stroke={positive ? "#b55548" : "#347c62"} strokeWidth="2"/>
      <text x="10" y="149" fontSize="10" fill="#52637b">{points[0].date.slice(5)}</text><text x="470" y="149" textAnchor="end" fontSize="10" fill="#52637b">{points[points.length-1].date.slice(5)}</text>
    </svg>
    <label className={styles.consoleChartSlider}>Inspect trading day <input type="range" min="0" max={points.length-1} value={activeIndex} onChange={event => setHover(Number(event.target.value))}/></label>
  </div>;
}

function UsTicker({ ticker }: { ticker: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const target = document.createElement("div");
    target.className = "tradingview-widget-container__widget";
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-tickers.js";
    script.async = true;
    script.text = JSON.stringify({ symbols: [{ proName: "NASDAQ:"+ticker, title: ticker }], colorTheme: "light", locale: "en", isTransparent: true, showSymbolLogo: false });
    script.onerror = () => setFailed(true);
    node.replaceChildren(target, script);
    return () => node.replaceChildren();
  }, [ticker]);
  return <div className={styles.consoleUs}><div ref={ref} className="tradingview-widget-container"/>{failed && <p>Embedded quote unavailable.</p>}<p>U.S. quotes by <a href="https://www.tradingview.com/">TradingView</a>; exchange delays may apply.</p><a className={styles.cardLink} href={"https://www.tradingview.com/symbols/NASDAQ-"+ticker+"/"}>Open interactive chart <ArrowUpRight size={14} aria-hidden/></a></div>;
}

export default function MarketConsole({ initialQuotes }: { initialQuotes: Record<string, ClosingQuote> }) {
  const [marketIndex, setMarketIndex] = useState(0);
  const market = markets[marketIndex];
  const [ticker, setTicker] = useState(markets[0].positions[0].ticker);
  const [range, setRange] = useState(20);
  const [refresh, setRefresh] = useState(0);
  const [showPositions, setShowPositions] = useState(false);
  const [cache, setCache] = useState<Record<string, ClosingQuote[]>>({});
  const [status, setStatus] = useState("Select a symbol to inspect closing prices.");
  const [loading, setLoading] = useState(false);
  const position = market.positions.find(item => item.ticker === ticker) ?? market.positions[0];
  const domestic = market.currency === "TWD";
  const digits = domestic ? 0 : 2;
  const history = cache[position.ticker] ?? [];
  const close = history.length && history[history.length-1].date >= (initialQuotes[position.ticker]?.date ?? "") ? history[history.length-1] : initialQuotes[position.ticker];
  useEffect(() => {
    if (!domestic) return;
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]);
    setLoading(true);
    setStatus("Checking TWSE closing-price history…");
    loadHistory(position.ticker, signal).then(points => {
      if (controller.signal.aborted) return;
      setCache(current => ({ ...current, [position.ticker]: points }));
      setStatus("TWSE history received · "+points[points.length-1].date);
    }).catch(() => {
      if (!controller.signal.aborted) setStatus("TWSE history unavailable. Existing dated prices retained.");
    }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [domestic, position.ticker, refresh]);
  const total = market.positions.reduce((acc,p) => ({ cost: acc.cost+p.cost, profit: acc.profit+p.profit }), {cost:0,profit:0});
  const pnl = (p: Position) => p.cost ? p.profit/p.cost*100 : 0;
  return <section className={styles.holdings} aria-labelledby="holdings-heading">
    <div className={styles.consoleTop}><div><h3 id="holdings-heading"><ChartNoAxesColumnIncreasing aria-hidden/> Market Console</h3><p>Portfolio &amp; market monitor</p></div><span className={styles.consoleMode}>READ ONLY</span></div>
    <div className={styles.consoleToolbar}>
      <GlassSegments label="Market" value={String(marketIndex)} options={markets.map((m,i) => ({value:String(i),label:i===0 ? "Taiwan" : "US"}))} onChange={value => { const i=Number(value);setMarketIndex(i);setTicker(markets[i].positions[0].ticker); }} />
      <button type="button" className={styles.consoleUtility} data-glass-host="" data-portfolio-glass="" aria-expanded={showPositions} onClick={() => setShowPositions(v=>!v)}><GlassEffect />{showPositions ? "Hide" : "Show"} position details</button>
    </div>
    <p className={styles.consoleDate}>Holdings snapshot · <time dateTime={holdingsSnapshot}>{holdingsSnapshot}</time> · {market.currency} · P/L excludes dividends</p>
    <dl className={styles.consoleMetrics}>
      <div><dt>Snapshot value</dt><dd>{amount(total.cost+total.profit,digits)}</dd></div>
      <div><dt>Cost basis</dt><dd>{amount(total.cost,digits)}</dd></div>
      <div><dt>Unrealized P/L</dt><dd data-direction={total.profit>=0?"up":"down"}>{signed(total.profit,digits)}</dd><small data-direction={total.profit>=0?"up":"down"}>{signed(total.cost?total.profit/total.cost*100:0)}%</small></div>
    </dl>
    <div className={styles.consoleWorkspace}>
      <div className={styles.consoleWatchlist} aria-label="Watchlist"><h4>Watchlist</h4>{market.positions.map(p => <button key={p.ticker} type="button" aria-pressed={p.ticker===position.ticker} onClick={()=>setTicker(p.ticker)}><span><strong>{p.ticker}</strong><small>{p.name}</small></span><span data-direction={p.profit>=0?"up":"down"}>{signed(pnl(p))}%</span></button>)}</div>
      <div className={styles.consoleInstrument}>
        <div className={styles.consoleInstrumentHeader}><div><p>{position.ticker} · {position.name}</p>{domestic && <strong>{close ? amount(close.price)+" TWD" : "—"}</strong>}{domestic && <small>{close ? "Latest known close · "+close.date : "Closing price unavailable"}</small>}</div>{domestic && <button className={styles.consoleUtility} data-glass-host="" data-portfolio-glass="" type="button" disabled={loading} onClick={()=>setRefresh(n=>n+1)}><GlassEffect /><RefreshCw size={14} aria-hidden/>Refresh</button>}</div>
        {domestic ? <><GlassSegments label="Chart range" compact value={String(range)} options={[{value:"5",label:"5 sessions"},{value:"20",label:"20 sessions"}]} onChange={value=>setRange(Number(value))} /><PriceChart key={position.ticker+"-"+range} points={history.slice(-range)}/><p className={styles.consoleStatus} role="status">{status}</p><a className={styles.cardLink} href="https://www.twse.com.tw/zh/trading/historical/stock-day.html">TWSE closing-price source <ArrowUpRight size={14} aria-hidden/></a></> : <UsTicker key={position.ticker} ticker={position.ticker}/>}
      </div>
    </div>
    {showPositions && <div className={styles.consolePositions}><table className={styles.positions} aria-label={market.currency+" holdings snapshot"}><thead><tr><th scope="col">Symbol</th><th scope="col">Shares</th><th scope="col">Avg. price</th><th scope="col">P/L</th></tr></thead><tbody>{market.positions.map(p=><tr key={p.ticker}><th scope="row">{p.ticker}</th><td>{p.shares.toLocaleString("en-US",{maximumFractionDigits:8})}</td><td>{p.average.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:domestic?2:6})}</td><td data-direction={p.profit>=0?"up":"down"}>{signed(p.profit,digits)}</td></tr>)}</tbody></table></div>}
    <p className={styles.consoleDate}>Red = gain · green = loss. Snapshot totals are not recalculated from current quotes. No order placement.</p>
  </section>;
}
