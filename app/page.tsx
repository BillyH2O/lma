import HeroSection from "./components/features/landing/hero/HeroSection";
import heroData from "./components/features/landing/hero/data/hero";
import { Navbar } from "./components/layout/navbar";
import Footer from "./components/layout/footer";
//import StatsSection from "./components/features/landing/stats/StatsSection";
import AboutSection from "./components/features/landing/about/AboutSection";
import { aboutData } from "./components/features/landing/about/data/about";
import HowItWorksSection from "./components/features/landing/how-it-works/HowItWorksSection";
import WaterStressSection from "./components/features/landing/water-stress/WaterStressSection";
import WhyUsSection from "./components/features/landing/why-us/WhyUsSection";
import StatsSelectorSection from "./components/features/landing/stats-chart/StatsSelectorSection";
import FAQSection from "./components/features/landing/faq/FAQSection";
import UpsellSection from "./components/features/landing/upsell/UpsellSection";


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <Navbar />
      <HeroSection darkEffect={true} backgroundImage={heroData.backgroundImage} title={heroData.title} description={heroData.description} button1Label={heroData.button1Label} button2Label={heroData.button2Label} id={heroData.id} id2={heroData.id2 || null} />
      <WaterStressSection />
      <AboutSection 
        title={aboutData.title}
        description={aboutData.description}
        imageSrc={aboutData.imageSrc}
        imageAlt={aboutData.imageAlt}
      />
      <WhyUsSection />
      {/*<StatsSection />*/}
      <StatsSelectorSection />
      <HowItWorksSection />
      <FAQSection />
      <UpsellSection />
      <Footer />
    </div>
  );
}
