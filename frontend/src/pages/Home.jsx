import ServiceContent from "@/components/home/ServiceContent";
import HeroSection from "../components/home/HeroSection";
import { getAllServices } from "@/services/serviceApi";
import { useEffect, useState } from "react";
import { CalendarDays, ClipboardCheck, Stethoscope } from "lucide-react";

const steps = [
  {
    icon: Stethoscope,
    title: "Choose a service",
    text: "Browse consultations with clear fees and durations.",
  },
  {
    icon: CalendarDays,
    title: "Pick a date and time",
    text: "See the available slots and select what suits you.",
  },
  {
    icon: ClipboardCheck,
    title: "Manage your visit",
    text: "View or cancel your appointments from your account.",
  },
];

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
      <section className="relative mx-auto -mt-16 max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 rounded-2xl bg-white p-8 shadow-lg md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F3] text-[#007C86]">
                <step.icon size={24} />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">{step.title}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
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