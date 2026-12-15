import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ToolsProvider } from "@/components/tools-context";
import { SriTools } from "@/components/sri-tools";
import { Solutions } from "@/components/solutions";
import { Projects } from "@/components/projects";
import { DayTimeline } from "@/components/day-timeline";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <ToolsProvider>
          <Hero />
          <SriTools />
        </ToolsProvider>
        <DayTimeline />
        <Solutions />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
