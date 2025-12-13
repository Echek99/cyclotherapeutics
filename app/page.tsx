import HeroSection from "@/components/home/HeroSection";
import ScienceTeaser from "@/components/home/ScienceTeaser";
import InteractivePipeline from "@/components/home/InteractivePipeline";
import PatientStories from "@/components/home/PatientStories";
import InvestorTicker from "@/components/home/InvestorTicker";

export default function Home() {
  return (
    <>
      <HeroSection />
      <InvestorTicker />
      <ScienceTeaser />
      <InteractivePipeline />
      <PatientStories />
    </>
  );
}
