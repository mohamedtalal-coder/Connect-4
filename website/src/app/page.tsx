import { HowAiWorksSection } from "@/features/ai-explainer/components/HowAiWorksSection";
import { GameArena } from "@/features/game/components/GameArena";
import { HeroSection } from "@/features/hero/components/HeroSection";
import { Footer } from "@/shared/components/Footer";
import { Navbar } from "@/shared/components/Navbar";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <GameArena />
        <HowAiWorksSection />
      </main>
      <Footer />
    </div>
  );
}
