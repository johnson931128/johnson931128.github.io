export const githubOwner = "johnson931128";

// A dated, verified fallback for static rendering and GitHub API outages.
export const commitSnapshots = [
  { repo: "Distributed-System", sha: "12baa4738ed54a961e026022534e6b43a39f3042", date: "2026-12-03T18:31:07Z", title: "docs(pdf): compile complete study notes (Ch00-Ch09, Glossary & Amazon Dynamo SOSP 2007) into single PDF" },
  { repo: "WUWAOS", sha: "ad004849fd00b39d992d079900a23405aaa1440c", date: "2026-12-01T13:44:46Z", title: "Shorten boot and separate desktop terminal sessions" },
  { repo: "amr_software_ws", sha: "ea5624f887395ad655c28777ed5dda7b044bcd82", date: "2026-08-15T07:02:38Z", title: "Update FSM let AMR be the mission control" },
];

type PersonalUpdates = {
  leetcode?: { profile: string; solved: number; asOf: string };
  holdings: { ticker: string; shares?: number }[];
  news: { title: string; href: string; date: string }[];
};

export const personalUpdates: PersonalUpdates = { holdings: [], news: [] };
