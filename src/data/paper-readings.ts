export type PaperReading = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  category: string;
  summary: string;
  topics: readonly string[];
  notesHref: string;
  paperHref: string;
  relatedHref: string;
};

export const paperReadings: readonly PaperReading[] = [
  {
    id: "amazon-dynamo-sosp2007",
    title: "Dynamo: Amazon’s Highly Available Key-value Store",
    authors: "Giuseppe DeCandia et al.",
    venue: "SOSP",
    year: 2007,
    category: "Distributed Systems",
    summary: "Study of a highly available key-value store: partitioning and replication, availability–consistency trade-offs, object versioning, conflict resolution, and production tail-latency requirements. The reading notes follow the original paper’s sections, with Chinese explanations, diagrams, and connections to course concepts.",
    topics: ["Consistent hashing", "Vector clocks", "Quorum-like replication", "Gossip", "Anti-entropy", "Tail latency"],
    notesHref: "https://github.com/johnson931128/Distributed-System/blob/main/notes/amazon-dynamo-sosp2007.md",
    paperHref: "https://github.com/johnson931128/Distributed-System/blob/main/reference/amazon-dynamo-sosp2007.pdf",
    relatedHref: "/notes/distributed-systems",
  },
];
