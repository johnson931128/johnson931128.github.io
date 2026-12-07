export type LearningNoteSubjectSlug =
  | "computer-organization"
  | "ros-2"
  | "operating-systems"
  | "distributed-systems"
  | "amr";

export type LearningNote = {
  slug: string;
  title: string;
  group?: string | null;
  updatedAt?: string;
  url: string;
};

export type LearningNoteSubject = {
  slug: LearningNoteSubjectSlug;
  title: string;
  description: string;
  source?: "GitHub" | "HackMD";
  notes: readonly LearningNote[];
};

const DISTRIBUTED_SYSTEMS_BASE_URL = "https://github.com/johnson931128/Distributed-System/blob/main/notes/";
const HACKMD_BASE_URL = "https://hackmd.io/@johnson931128/";

const chapterNumber = (title: string) => {
  const match = /^(?:ch(?:apter)?\s*|)(\d+)(?:\.\d+)?/i.exec(title);
  return match ? Number(match[1]) : null;
};

export function sortLearningNotes(notes: readonly LearningNote[]) {
  return notes
    .map((note, index) => ({ note, index, chapter: chapterNumber(note.title) }))
    .sort((a, b) => {
      if (a.chapter !== null && b.chapter !== null) {
        return a.chapter - b.chapter || a.index - b.index;
      }

      if (a.chapter !== null) return -1;
      if (b.chapter !== null) return 1;
      return a.index - b.index;
    })
    .map(({ note }) => note);
}

// Keep this shape stable so a future build-time HackMD sync can replace the
// note arrays without changing the homepage or subject page components.
export const LEARNING_NOTE_SUBJECTS: readonly LearningNoteSubject[] = [
  {
    slug: "computer-organization",
    title: "Computer Organization",
    description: "Foundations of processors, memory, and the systems built around them.",
    notes: [
      { slug: "r18S3BNy-g", title: "ch1", group: null, url: `${HACKMD_BASE_URL}r18S3BNy-g` },
      { slug: "H1Na16eJbl", title: "ch2", group: null, url: `${HACKMD_BASE_URL}H1Na16eJbl` },
      { slug: "SJHI3Saagg", title: "CH2", group: null, url: `${HACKMD_BASE_URL}SJHI3Saagg` },
      { slug: "SJBM9xHkbx", title: "ch3", group: null, url: `${HACKMD_BASE_URL}SJBM9xHkbx` },
      {
        slug: "rkvSyE_Mbx",
        title: "Ch4_single_cycle",
        group: null,
        url: `${HACKMD_BASE_URL}rkvSyE_Mbx`,
      },
      {
        slug: "BJ65MLeQbx",
        title: "ch4_2_pipeline",
        group: null,
        url: `${HACKMD_BASE_URL}BJ65MLeQbx`,
      },
      { slug: "Hynti13EWx", title: "分年分", group: null, url: `${HACKMD_BASE_URL}Hynti13EWx` },
      { slug: "HkyYFIi4-x", title: "考古", group: null, url: `${HACKMD_BASE_URL}HkyYFIi4-x` },
    ],
  },
  {
    slug: "ros-2",
    title: "ROS 2",
    description: "Robotics middleware, communication, and software composition.",
    notes: [
      { slug: "rkai7ndAge", title: "tf2 part1", group: "tf2", url: `${HACKMD_BASE_URL}rkai7ndAge` },
      { slug: "BkmIHwLJWe", title: "Other", group: "tf2", url: `${HACKMD_BASE_URL}BkmIHwLJWe` },
      {
        slug: "HyVapUcJ-e",
        title: "TF Marker Manager",
        group: "intermediate",
        url: `${HACKMD_BASE_URL}HyVapUcJ-e`,
      },
      {
        slug: "S1fnvUjeWx",
        title: "URDF",
        group: "intermediate",
        url: `${HACKMD_BASE_URL}S1fnvUjeWx`,
      },
      {
        slug: "S1LKP49J-x",
        title: "Using the Node Interfaces Template Class (C++)",
        group: "intermediate",
        url: `${HACKMD_BASE_URL}S1LKP49J-x`,
      },
      {
        slug: "HkAEVg91Ze",
        title: "Writing a Composable Node (C++)",
        group: "intermediate",
        url: `${HACKMD_BASE_URL}HkAEVg91Ze`,
      },
      {
        slug: "BJvXyx9yZg",
        title: "Composing multiple nodes in a single process",
        group: "intermediate",
        url: `${HACKMD_BASE_URL}BJvXyx9yZg`,
      },
      {
        slug: "BJRMrSA-be",
        title: "Phase 3 操作指南",
        group: "action",
        url: `${HACKMD_BASE_URL}BJRMrSA-be`,
      },
      { slug: "SJRu74L0le", title: "Action", group: "action", url: `${HACKMD_BASE_URL}SJRu74L0le` },
      {
        slug: "S1rLdkhhxg",
        title: "Client Library",
        group: "Client Library",
        url: `${HACKMD_BASE_URL}S1rLdkhhxg`,
      },
      {
        slug: "r11uLHICel",
        title: "CMakeLists.txt & Package.xml 撰寫原則",
        group: "Client Library",
        url: `${HACKMD_BASE_URL}r11uLHICel`,
      },
      {
        slug: "HylOV8qnxWe",
        title: "ORB-slam3 實作(筆電)",
        group: "ORB-slam3",
        url: `${HACKMD_BASE_URL}HylOV8qnxWe`,
      },
      { slug: "Hyiw7yik-e", title: "大方向", group: null, url: `${HACKMD_BASE_URL}Hyiw7yik-e` },
      {
        slug: "HkBGLQ8eWl",
        title: "大方向二 (待修)",
        group: null,
        url: `${HACKMD_BASE_URL}HkBGLQ8eWl`,
      },
      { slug: "ryTv6Kjxbl", title: "目前進度", group: null, url: `${HACKMD_BASE_URL}ryTv6Kjxbl` },
      { slug: "SyJlV4fCeg", title: "複習用(專題)", group: null, url: `${HACKMD_BASE_URL}SyJlV4fCeg` },
      { slug: "SJftEBApgg", title: "Intermediate", group: null, url: `${HACKMD_BASE_URL}SJftEBApgg` },
      {
        slug: "rJ_IbH10le",
        title: "🧭 Modern C++11–23 全語法大全",
        group: null,
        url: `${HACKMD_BASE_URL}rJ_IbH10le`,
      },
    ],
  },
  {
    slug: "operating-systems",
    title: "Operating Systems",
    description: "Processes, memory, and the interfaces that make systems useful.",
    notes: [
      { slug: "H1_aLYfhWx", title: "ch1 Introduction", group: null, url: `${HACKMD_BASE_URL}H1_aLYfhWx` },
      {
        slug: "ryunYrrnWe",
        title: "ch2 Operating-System Structures",
        group: null,
        url: `${HACKMD_BASE_URL}ryunYrrnWe`,
      },
      { slug: "HJi-3fusZe", title: "ch3 Process", group: null, url: `${HACKMD_BASE_URL}HJi-3fusZe` },
      { slug: "HkKNBYiiZg", title: "ch4 Thread", group: null, url: `${HACKMD_BASE_URL}HkKNBYiiZg` },
      {
        slug: "S1ChJcy2We",
        title: "ch5 CPU schedueling",
        group: null,
        url: `${HACKMD_BASE_URL}S1ChJcy2We`,
      },
      {
        slug: "r1iD2IhTWx",
        title: "ch6 Synchronization Tools",
        group: null,
        url: `${HACKMD_BASE_URL}r1iD2IhTWx`,
      },
      { slug: "r1Fi0EhCWx", title: "ch8 Deadlocks", group: null, url: `${HACKMD_BASE_URL}r1Fi0EhCWx` },
      { slug: "Hk7_IxaA-e", title: "ch9 Main Memory", group: null, url: `${HACKMD_BASE_URL}Hk7_IxaA-e` },
      {
        slug: "rJ0VOjA1Ge",
        title: "ch10 Virtual Momory",
        group: null,
        url: `${HACKMD_BASE_URL}rJ0VOjA1Ge`,
      },
      { slug: "rJomMGVffe", title: "ch11", group: null, url: `${HACKMD_BASE_URL}rJomMGVffe` },
      {
        slug: "B1bmwfPbMg",
        title: "chapter 11 Mass-Storage Structure",
        group: null,
        url: `${HACKMD_BASE_URL}B1bmwfPbMg`,
      },
      { slug: "HkHEAfPbfe", title: "ch12  I/O Systems", group: null, url: `${HACKMD_BASE_URL}HkHEAfPbfe` },
      {
        slug: "BysXwv6WGl",
        title: "Chapter 13 file system Interface",
        group: null,
        url: `${HACKMD_BASE_URL}BysXwv6WGl`,
      },
      {
        slug: "SkUyDj6bGl",
        title: "chapter 14 File-System Implementation",
        group: null,
        url: `${HACKMD_BASE_URL}SkUyDj6bGl`,
      },
      {
        slug: "HyHFT-JGze",
        title: "chapter 15  File System  Internals",
        group: null,
        url: `${HACKMD_BASE_URL}HyHFT-JGze`,
      },
      { slug: "r1lvB6mGfl", title: "9.6", group: null, url: `${HACKMD_BASE_URL}r1lvB6mGfl` },
      { slug: "Byt1CQAA-l", title: "名詞百科", group: null, url: `${HACKMD_BASE_URL}Byt1CQAA-l` },
      { slug: "rk5SZG4MMl", title: "期末名詞表", group: null, url: `${HACKMD_BASE_URL}rk5SZG4MMl` },
    ],
  },
  {
    slug: "distributed-systems",
    title: "Distributed Systems",
    description: "Logical clocks, fault tolerance, consensus, replication, distributed storage, stream processing, and paper notes.",
    source: "GitHub",
    notes: [
      {
        slug: "00-course-introduction",
        title: "Chapter 00 — Course Introduction",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}00-course-introduction.md`,
      },
      {
        slug: "01-logical-clocks-checkpointing",
        title: "Chapter 01 — Logical Clocks, Global States & Checkpointing",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}01-logical-clocks-checkpointing.md`,
      },
      {
        slug: "02-fault-tolerance-paxos-raft",
        title: "Chapter 02 — Fault Tolerance, Paxos & Raft",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}02-fault-tolerance-paxos-raft.md`,
      },
      {
        slug: "03-zookeeper",
        title: "Chapter 03 — ZooKeeper",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}03-zookeeper.md`,
      },
      {
        slug: "04-peer-to-peer-gossip",
        title: "Chapter 04 — P2P & Gossip",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}04-peer-to-peer-gossip.md`,
      },
      {
        slug: "05-consistency-replication-transactions",
        title: "Chapter 05 — Consistency, Replication & Transactions",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}05-consistency-replication-transactions.md`,
      },
      {
        slug: "06-leveldb-hbase",
        title: "Chapter 06 — LevelDB & HBase",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}06-leveldb-hbase.md`,
      },
      {
        slug: "07-hdfs-mapreduce-yarn-spark",
        title: "Chapter 07 — HDFS, MapReduce, YARN & Spark",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}07-hdfs-mapreduce-yarn-spark.md`,
      },
      {
        slug: "08-kafka-stream-processing",
        title: "Chapter 08 — Kafka & Stream Processing",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}08-kafka-stream-processing.md`,
      },
      {
        slug: "09-blockchain-foundations",
        title: "Chapter 09 — Blockchain Foundations",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}09-blockchain-foundations.md`,
      },
      {
        slug: "glossary",
        title: "Glossary — 全課程名詞大全",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}glossary.md`,
      },
      {
        slug: "amazon-dynamo-sosp2007",
        title: "Dynamo — Amazon’s Highly Available Key-value Store (SOSP 2007)",
        group: null,
        url: `${DISTRIBUTED_SYSTEMS_BASE_URL}amazon-dynamo-sosp2007.md`,
      },
    ],
  },
  {
    slug: "amr",
    title: "AMR",
    description: "Mobile robot software, simulation, and navigation foundations.",
    notes: [
      { slug: "HkcZ9ny9Wg", title: "專題紀錄 1", group: null, url: `${HACKMD_BASE_URL}HkcZ9ny9Wg` },
      { slug: "B1cCB8uRZx", title: "專題紀錄2", group: null, url: `${HACKMD_BASE_URL}B1cCB8uRZx` },
      { slug: "rk8TX00eGe", title: "專題紀錄3", group: null, url: `${HACKMD_BASE_URL}rk8TX00eGe` },
      { slug: "S1wXQkudZx", title: "軟體模擬開發", group: null, url: `${HACKMD_BASE_URL}S1wXQkudZx` },
      { slug: "H1PDpuJrbe", title: "手持LIDAR進行SLAM", group: null, url: `${HACKMD_BASE_URL}H1PDpuJrbe` },
      { slug: "Hyuv_TtIZe", title: "七日計畫", group: null, url: `${HACKMD_BASE_URL}Hyuv_TtIZe` },
    ],
  },
];

export function getLearningNoteSubject(slug: string) {
  return LEARNING_NOTE_SUBJECTS.find((subject) => subject.slug === slug);
}
