import VideoGallery from "@/components/portfolio/video-gallery";

export const metadata = {
  title: "MDSBU EtherCAT Analyzer Demo",
  description: "Waveform and analysis demos for the MDSBU EtherCAT Analyzer.",
};

const demos = [
  {
    id: "demo-01",
    title: "Waveform",
    src: "/demos/mdsbu-ethercat-analyzer/waveform.mp4",
    aspectRatio: "2552 / 1380",
  },
  {
    id: "demo-02",
    title: "Analyze",
    src: "/demos/mdsbu-ethercat-analyzer/analyze.mp4",
    aspectRatio: "1248 / 952",
  },
] as const;

export default function DemoPage() {
  return <VideoGallery title="EtherCAT Analyzer demos" category="Delta Electronics / Internship demo"
    back={{ href: "/#experience", label: "Back to experience" }} demos={demos} />;
}
