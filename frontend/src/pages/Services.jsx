import { useEffect, useState } from "react";
import  {getAllServices } from "@/services/serviceApi";
import ServiceList from "@/components/services/ServiceList";
import servicesHero from "@/assets/images/hero_bgImg.webp";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllServices();

        if (response._status) {
          setServices(response._data || []);
        } else {
          setError(response._message || "Unable to load services.");
        }
      } catch (err) {
        setError(err._message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <main className="min-h-screen bg-[#F0F8FA] shadow-[0_6rem_#F0F8FA]">
      <img
        src={servicesHero}
        alt="Doctor talking with a patient in a bright clinic"
        className="h-72 w-full object-cover object-[50%_30%] sm:h-96 lg:h-120"
      />
      <section className="relative mx-auto -mt-20 max-w-3xl px-5 lg:-mt-24">
        <div className="rounded-2xl bg-white px-6 py-10 text-center shadow-lg sm:px-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#007C86]">
            CareBook Healthcare
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Our Healthcare Services
          </h1>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
            Explore our healthcare services and find the right care for your
            needs.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        {loading ? (
          <div className="py-16 text-center">
            <p className="text-gray-600">Loading services...</p>
          </div>
        ) : error ? (
          <div className="rounded-lg bg-red-50 p-5 text-center text-red-600">
            {error}
          </div>
        ) : services.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-gray-600">
              No services are currently available.
            </p>
          </div>
        ) : (
          <ServiceList services={services} />
        )}
      </section>
    </main>
  );
}

export default Services;
