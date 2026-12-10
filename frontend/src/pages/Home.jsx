import ServiceContent from "@/components/home/ServiceContent";
import HeroSection from "../components/home/HeroSection";
import { getAllServices } from "@/services/serviceApi";
import { useEffect, useState } from "react";

function Home() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await getAllServices();

        if (response._status) {
          setServices(response._data || []);
        }
      } catch (error) {
        console.error("Failed to fetch services:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="min-h-screen">
      <HeroSection />
        {!loading && (
        <ServiceContent services={services.slice(0, 3)} />
      )}
        {loading && (
        <p className="py-12 text-center text-gray-500">
          Loading services...
        </p>
      )}
    </div>
  );
}

export default Home;