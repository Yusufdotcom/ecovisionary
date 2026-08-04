import type { Metadata } from "next";

import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ImpactCounter } from "@/components/home/ImpactCounter";
import { Mission } from "@/components/home/Mission";
import { TeamShowcase } from "@/components/home/TeamShowcase";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

/** Refresh impact totals without a full redeploy. */
export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME} — Children-led climate & tree planting`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
  },
};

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

