import { ConsultationProvider } from "@/components/layout/ConsultationProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { GrowthFramework } from "@/components/sections/GrowthFramework";
import { CoreServices } from "@/components/sections/CoreServices";
import { WhyUs } from "@/components/sections/WhyUs";
import { OutcomesStrip } from "@/components/sections/OutcomesStrip";
import { Clients } from "@/components/sections/Clients";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <ConsultationProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-brand focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <GrowthFramework />
        <CoreServices />
        <WhyUs />
        <OutcomesStrip />
        <Clients />
        <EngagementModels />
        <FinalCTA />
      </main>
      <Footer />
    </ConsultationProvider>
  );
}
