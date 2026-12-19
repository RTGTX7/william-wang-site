import AuroraBackground from "@/components/backgrounds/AuroraBackground";
import GlassNav from "@/components/navigation/GlassNav";
import Hero from "@/components/hero/Hero";
import AboutSection from "@/components/about/AboutSection";

export default function Home() {
  return (
    <>
      <AuroraBackground />
      <GlassNav />
      <main>
        <Hero />
        <AboutSection />
      </main>
    </>
  );
}