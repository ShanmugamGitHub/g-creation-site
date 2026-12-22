import { ConsultationProvider } from "@/components/layout/ConsultationProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { CoreServices } from "@/components/sections/CoreServices";
import { GrowthFramework } from "@/components/sections/GrowthFramework";
import { WhyUs } from "@/components/sections/WhyUs";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <ConsultationProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-xl focus:bg-brand focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline focus:outline-[2.5px] focus:outline-offset-[3px] focus:outline-brand"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <SelectedWork />
        <CoreServices />
        <GrowthFramework />
        <WhyUs />
        <FinalCTA />
      </main>
      <Footer />
    </ConsultationProvider>
  );
}
