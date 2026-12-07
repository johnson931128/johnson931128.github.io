import { ArrowUpRight, CodeXml, GitCommitHorizontal, Newspaper } from "lucide-react";
import { commitSnapshots, githubOwner, leetcodeSnapshot, selectedNews } from "@/data/activity";
import GitHubCalendar from "./github-calendar";
import Holdings from "./holdings";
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
  const { easy, medium, hard, asOf } = leetcodeSnapshot;
  return (
    <div className={styles.activity}>
      <section className={styles.commitPanel} aria-labelledby="github-activity-heading">
        <h3 id="github-activity-heading"><GitCommitHorizontal aria-hidden />GitHub activity</h3>
        <GitHubCalendar />
        <h4 className={styles.activitySubheading}>Latest commits by project</h4>
        <ul>{commits.map(({ repo, sha, date, title }) => (
          <li key={repo}><a href={`https://github.com/${githubOwner}/${repo}/commit/${sha}`}>
            <span className={styles.commitMeta}><strong>{repo}</strong><time dateTime={date}>{date.slice(0, 10)}</time></span>
            <span>{title}</span>
          </a></li>
        ))}</ul>
      </section>
      <section aria-labelledby="leetcode-heading">
          <h3 id="leetcode-heading"><CodeXml aria-hidden />LeetCode</h3>
          <p><strong className={styles.solved}>{easy + medium + hard}</strong> problems solved</p>
          <dl className={styles.difficulty}>{Object.entries({ Easy: easy, Medium: medium, Hard: hard }).map(([label, count]) =>
            <div key={label}><dt>{label}</dt><dd>{count}</dd></div>)}</dl>
          <p className={styles.leetcodeFooter}><time dateTime={asOf}>{asOf}</time> <a href="https://leetcode.com/u/fanj631/" className={styles.cardLink}>LeetCode profile <ArrowUpRight size={15} aria-hidden /></a></p>
      </section>
      <section aria-labelledby="news-heading"><h3 id="news-heading"><Newspaper aria-hidden />Selected news</h3>
          {selectedNews.length ? <ul>{selectedNews.map(({ title, href, date }) => <li key={href}><a href={href}>{title}</a> · <time>{date}</time></li>)}</ul> : <p>No stories selected yet.</p>}
      </section>
      <Holdings />
    </div>
  );
}
