import AuroraBackground from "@/components/backgrounds/AuroraBackground";
import CommandPalette from "@/components/shell/CommandPalette";
import Dashboard from "@/components/dashboard/Dashboard";
import LeftNav from "@/components/shell/LeftNav";
import LinkEditor from "@/components/shell/LinkEditor";
import RightPanel from "@/components/shell/RightPanel";
import SmoothScroll from "@/components/smooth/SmoothScroll";
import TopBar from "@/components/shell/TopBar";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <AuroraBackground />
      <TopBar />
      <div
        id="top"
        className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-5 px-4 pb-12 pt-24 lg:grid-cols-[268px_minmax(0,1fr)] xl:grid-cols-[268px_minmax(0,1fr)_296px]"
      >
        <LeftNav />
        <main className="min-w-0">
          <Dashboard />
        </main>
        <RightPanel />
      </div>
      <CommandPalette />
      <LinkEditor />
    </>
  );
}