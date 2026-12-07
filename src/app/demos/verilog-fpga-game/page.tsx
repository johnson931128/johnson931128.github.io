import VideoGallery from "@/components/portfolio/video-gallery";

export const metadata = {
  title: "Verilog FPGA Game Demo",
  description: "Video demo for the Basys 3 VGA game project.",
};

const demos = [{ id: "demo-v3", title: "Final project — V3", src: "/demos/verilog-fpga-game/demo-v3.mp4" }];

export default function DemoPage() {
  return <VideoGallery title="FPGA game demo" category="Verilog / Basys 3 / Demo"
    back={{ href: "/#work", label: "Back to selected work" }} demos={demos} />;
}
