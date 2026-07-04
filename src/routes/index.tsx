import { createFileRoute } from "@tanstack/react-router";
import { Loader } from "@/components/portfolio/Loader";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Timeline } from "@/components/portfolio/Timeline";
import { Achievements } from "@/components/portfolio/Achievements";
import { Impact } from "@/components/portfolio/Impact";
import { Vision } from "@/components/portfolio/Vision";
import { WhyMe } from "@/components/portfolio/WhyMe";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Timeline />
        <Achievements />
        <Impact />
        <Vision />
        <WhyMe />
      </main>
      <Footer />
    </div>
  );
}
