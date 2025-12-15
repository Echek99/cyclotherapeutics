import HeroSection from "@/components/home/HeroSection";
import ScienceTeaser from "@/components/home/ScienceTeaser";
import InteractivePipeline from "@/components/home/InteractivePipeline";
import PatientStories from "@/components/home/PatientStories";
import FeaturedStories from "@/components/home/FeaturedStories";
import InvestorTicker from "@/components/home/InvestorTicker";
import MergerBanner from "@/components/home/MergerBanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MergerBanner />
      <InvestorTicker />
      <ScienceTeaser />
      <InteractivePipeline />
      <FeaturedStories />
      <PatientStories />
    </>
  );
}
