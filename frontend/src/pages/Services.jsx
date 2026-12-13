import { useEffect, useState } from "react";
import  {getAllServices } from "@/services/serviceApi";
import ServiceContent from "@/components/home/ServiceContent";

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
    <main className="min-h-screen bg-[#F0F8FA]">
      <section className="bg-white px-4 py-14 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#007C86]">
          CareBook Healthcare
        </p>

        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Our Healthcare Services
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
          Explore our healthcare services and find the right care for your
          needs.
        </p>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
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
          <ServiceContent services={services}  />
        )}
      </section>
    </main>
  );
}

export default Services;
