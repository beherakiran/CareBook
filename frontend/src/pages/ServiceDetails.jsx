import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Clock, ArrowLeft, CalendarDays, Stethoscope } from "lucide-react";
import { getServiceDetails } from "@/services/serviceApi";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

function ServiceDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServiceDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getServiceDetails(id);

        if (response._status) {
          setService(response._data);
        } else {
          setError(response._message || "Service not found.");
        }
      } catch (err) {
        setError(err._message || "Unable to load service details.");
      } finally {
        setLoading(false);
      }
    };

    fetchServiceDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">Loading service details...</p>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <p className="mb-5 text-red-600">{error || "Service not found."}</p>

        <Link
          to="/services"
          className="inline-flex items-center justify-center rounded-md bg-[#007C86] px-4 py-2 text-sm font-medium text-white hover:bg-[#00656D]"
        >
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <section className="page-band min-h-screen px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/services"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white hover:underline"
        >
          <ArrowLeft size={17} />
          Back to Services
        </Link>

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
          <div className="bg-[#E6F4F3] px-6 py-10 sm:px-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#007C86]">
              <Stethoscope size={28} />
            </div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#007C86]">
              CareBook Service
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {service.service_name}
            </h1>

            <p className="mt-3 max-w-2xl leading-7 text-gray-600">
              {service.description}
            </p>
          </div>
          <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-10">
            <div className="rounded-xl border border-gray-200 p-5">
              <div className="mb-3 flex items-center gap-2 text-gray-500">
                <CalendarDays size={20} />
                <span className="text-sm">Service Price</span>
              </div>

              <p className="text-2xl font-bold text-[#007C86]">
                ₹{service.price}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 p-5">
              <div className="mb-3 flex items-center gap-2 text-gray-500">
                <Clock size={20} />
                <span className="text-sm">Duration</span>
              </div>

              <p className="text-2xl font-bold text-gray-900">
                {service.duration} minutes
              </p>
            </div>
          </div>
          <div className="border-t border-gray-100 p-6 sm:px-10">
            <p className="mb-4 text-sm text-gray-600">
              Ready to schedule your appointment?
            </p>
            <Button
              onClick={() =>
              navigate("/book-appointment", {
             state: { serviceId: service._id },
             })
            }
  className="h-12 rounded-xl bg-[#007C86] px-6 text-base font-semibold hover:bg-[#00656D]"
>
  Book Appointment
</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceDetails;
