import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import snapshot from "@/data/github-contributions.json";
import { githubOwner } from "@/data/activity";
import styles from "./portfolio.module.css";

const dayMs = 86_400_000;
const month = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

async function loadCalendar() {
  try {
    const response = await fetch(`https://github.com/users/${githubOwner}/contributions`, {
      cache: "force-cache", signal: AbortSignal.timeout(4500), headers: { "Accept-Language": "en-US" },
    });
    if (!response.ok) return snapshot;
    const html = await response.text();
    const counts = new Map(Array.from(html.matchAll(/<tool-tip[^>]*for="(contribution-day-component-[\d-]+)"[^>]*>\s*(No|[\d,]+) contributions? on/g),
      ([, id, count]) => [id, count === "No" ? 0 : Number(count.replaceAll(",", ""))]));
    const dates = Array.from(html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})" id="(contribution-day-component-[\d-]+)"/g),
      ([, date, id]) => ({ date, count: counts.get(id) })).sort((a, b) => a.date.localeCompare(b.date));
    if (dates.length >= 365 && dates.length <= 367) {
      const startsOn = dates[0].date;
      const start = Date.parse(startsOn);
      if (dates.every(({ date, count }, i) => count !== undefined && Date.parse(date) === start + i * dayMs)) {
        return { startsOn, counts: dates.map(({ count }) => count ?? 0) };
      }
    }
  } catch {
    // Keep the dated GitHub snapshot if the profile fragment is unavailable.
  }
  return snapshot;
}

const levels = [0, 1, 2, 3, 4];

export default async function GitHubCalendar() {
  const { startsOn, counts } = await loadCalendar();
  const start = new Date(startsOn);
  const offset = start.getUTCDay();
  const columns = Math.ceil((offset + counts.length) / 7);
  const max = Math.max(1, ...counts);
  const days = counts.map((count, index) => {
    const date = new Date(start.getTime() + index * dayMs);
    return { count, date, key: date.toISOString().slice(0, 10), week: Math.floor((offset + index) / 7) + 1 };
  });
  const through = days[days.length - 1].key;
  const total = counts.reduce((sum, count) => sum + count, 0);
  const active = counts.filter(Boolean).length;

  return <div className={styles.calendar}>
    <div className={styles.calendarStats}>
      <dl>
        <div><dt>Contributions</dt><dd>{total.toLocaleString("en-US")}</dd></div>
        <div><dt>Active days</dt><dd>{active}</dd></div>
      </dl>
      <a href={`https://github.com/${githubOwner}#contributions-calendar`} className={styles.cardLink}>GitHub profile <ArrowUpRight size={15} aria-hidden /></a>
    </div>
    <div className={styles.calendarScroll} tabIndex={0} aria-label="Contribution heatmap, scroll horizontally to see all weeks">
      <div className={styles.calendarLayout} style={{ "--calendar-columns": columns } as CSSProperties}>
        <div className={styles.calendarMonths} aria-hidden>
          {days.filter(({ date, week }) => date.getUTCDate() === 1 && week > 1 && week < columns - 1).map(({ date, key, week }) => (
            <span key={key} style={{ gridColumn: week }}>{month.format(date)}</span>
          ))}
        </div>
        <div className={styles.calendarGrid} role="img" aria-label={`${total} GitHub contributions across ${active} active days, ${startsOn} to ${through}`}>
          {days.map(({ key, date, count, week }) =>
            <span key={key} data-level={Math.ceil(count / max * 4)}
              style={{ gridColumn: week, gridRow: date.getUTCDay() + 1 }}
              title={`${key} · ${count} ${count === 1 ? "contribution" : "contributions"}`} />)}
        </div>
      </div>
    </div>
    <div className={styles.calendarCaption}>
      <span>Past year through <time dateTime={through}>{through}</time></span>
      <span aria-hidden>Less {levels.map((level) => <i key={level} data-level={level} />)} More</span>
    </div>
  </div>;
}
