import { ChartNoAxesColumnIncreasing, CodeXml, GitCommitHorizontal, Newspaper } from "lucide-react";
import { commitSnapshots, githubOwner, personalUpdates } from "@/data/activity";
import styles from "./portfolio.module.css";

async function latestCommit(fallback: (typeof commitSnapshots)[number]) {
  const api = `https://api.github.com/repos/${githubOwner}/${fallback.repo}/commits?author=${githubOwner}&per_page=1`;
  try {
    const response = await fetch(api, { cache: "force-cache", signal: AbortSignal.timeout(4000) });
    if (response.ok) {
      const [entry] = await response.json();
      const date = entry?.commit?.author?.date;
      const title = entry?.commit?.message?.split("\n")[0];
      if (/^[a-f0-9]{40}$/.test(entry?.sha) && title && Number.isFinite(Date.parse(date))) {
        return { repo: fallback.repo, sha: entry.sha, title, date: String(date) };
      }
    }
  } catch {
    // Offline builds retain the original commit and its actual date.
  }
  return fallback;
}

export default async function Activity() {
  const commits = (await Promise.all(commitSnapshots.map(latestCommit))).sort((a, b) => b.date.localeCompare(a.date));
  const { leetcode, holdings, news } = personalUpdates;
  return (
    <div className={styles.activity}>
      <div className={styles.commitPanel}>
        <h3><GitCommitHorizontal aria-hidden />GitHub activity</h3>
        <ul>{commits.map(({ repo, sha, date, title }) => (
          <li key={repo}><a href={`https://github.com/${githubOwner}/${repo}/commit/${sha}`}>
            <span className={styles.commitMeta}><strong>{repo}</strong><time dateTime={date}>{date.slice(0, 10)}</time></span>
            <span>{title}</span>
          </a></li>
        ))}</ul>
      </div>
      <div className={styles.personalPanel}>
        <div><h3><CodeXml aria-hidden />LeetCode</h3>
          {leetcode ? <p><a href={leetcode.profile}>{leetcode.solved} problems solved</a> · <time>{leetcode.asOf}</time></p> : <p>Solve count not published yet.</p>}
        </div>
        <div><h3><ChartNoAxesColumnIncreasing aria-hidden />Stock holdings</h3>
          {holdings.length ? <ul>{holdings.map(({ ticker, shares }) => <li key={ticker}>{ticker}{shares !== undefined && ` · ${shares} shares`}</li>)}</ul> : <p>No holdings published yet.</p>}
        </div>
        <div><h3><Newspaper aria-hidden />Selected news</h3>
          {news.length ? <ul>{news.map(({ title, href, date }) => <li key={href}><a href={href}>{title}</a> · <time>{date}</time></li>)}</ul> : <p>No stories selected yet.</p>}
        </div>
      </div>
    </div>
  );
}
