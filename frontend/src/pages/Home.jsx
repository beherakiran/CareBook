import ServiceContent from "@/components/home/ServiceContent";
import HeroSection from "../components/home/HeroSection";

function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServiceContent/>
    </div>
  );
}

export default Home;