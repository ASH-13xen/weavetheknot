import { MarkerHero } from "@/hero/MarkerHero";
import { Designs } from "@/landing/Designs";
import { Faq } from "@/landing/Faq";
import { Features } from "@/landing/Features";
import { FinalCta } from "@/landing/FinalCta";
import { Footer } from "@/landing/Footer";
import { HowItWorks } from "@/landing/HowItWorks";
import { Reveal } from "@/landing/Reveal";
import { WhyUs } from "@/landing/WhyUs";
import ui from "@/landing/ui.module.css";
import { Preloader } from "@/preloader/Preloader";

export default function Home() {
  return (
    <main>
      <Preloader />
      <MarkerHero />
      <div className={ui.page}>
        <HowItWorks />
        <Features />
        <Designs />
        <WhyUs />
        <Faq />
        <FinalCta />
        <Footer />
      </div>
      <Reveal />
    </main>
  );
}
