import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ImpactCounter } from "@/components/home/ImpactCounter";
import { Mission } from "@/components/home/Mission";
import { TeamShowcase } from "@/components/home/TeamShowcase";

export default function Home() {
  return (
    <main>
      <Hero />
      <Mission />
      <ImpactCounter />
      <TeamShowcase />
      <HowItWorks />
    </main>
  );
}

