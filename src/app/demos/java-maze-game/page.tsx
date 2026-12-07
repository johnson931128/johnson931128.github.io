import VideoGallery from "@/components/portfolio/video-gallery";

export const metadata = {
  title: "Java Maze Game Demo",
  description: "Two-player and single-player demos for the Java Maze Game.",
};

const demos = [
  {
    id: "demo-01",
    title: "Two-player mode",
    src: "/demos/java-maze-game/two-player.mp4",
  },
  {
    id: "demo-02",
    title: "Single-player mode",
    src: "/demos/java-maze-game/single-player.mp4",
  },
] as const;

export default function DemoPage() {
  return <VideoGallery title="Maze game demos" category="Java / Swing / Demo"
    back={{ href: "/#work", label: "Back to selected work" }} demos={demos} />;
}
