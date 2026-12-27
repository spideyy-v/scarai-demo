import React from "react";
import { PageShell } from "@/components/site/PageShell";
import { Hero } from "@/components/landing/Hero";
import { MarqueeStrip } from "@/components/landing/MarqueeStrip";
import { EvidenceWorkbench } from "@/components/landing/EvidenceWorkbench";
import { SystemDiagram } from "@/components/landing/SystemDiagram";
import { FeatureSteps } from "@/components/landing/FeatureSteps";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { Faq } from "@/components/landing/Faq";
import { Newsletter } from "@/components/landing/Newsletter";

import DemoTour from "@/components/landing/DemoTour";
import WorldNetwork from "@/components/landing/WorldNetwork";
import Reveal from "@/components/chrome/Reveal";

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <MarqueeStrip />
      <EvidenceWorkbench />
      <DemoTour />
      <Reveal><SystemDiagram /></Reveal>
      <FeatureSteps />
      <FeatureGrid />
      <WorldNetwork />
      <Faq />
      <Reveal><Newsletter /></Reveal>
    </PageShell>
  );
}
