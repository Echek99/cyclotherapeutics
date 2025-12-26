import HeroSection from "@/components/home/HeroSection";
import ScienceTeaser from "@/components/home/ScienceTeaser";
import InteractivePipeline from "@/components/home/InteractivePipeline";
import EmotiveCarousel from "@/components/patients/EmotiveCarousel";
import FeaturedStories from "@/components/home/FeaturedStories";
import FinancialSnapshot from "@/components/home/FinancialSnapshot";
import MergerBanner from "@/components/home/MergerBanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MergerBanner />
      <FinancialSnapshot />
      <ScienceTeaser />
      <InteractivePipeline />
      <FeaturedStories />
      <div className="py-20">
        <EmotiveCarousel />
      </div>
    </>
  );
}
