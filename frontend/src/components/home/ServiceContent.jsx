import { Clock, ArrowRight, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";

function ServiceContent({ services = [] }) {
  return (
    <section className="bg-white px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#007C86]">
            Our Services
          </p>

          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Healthcare services for you
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Explore our healthcare services and find the right consultation for
            your needs.
          </p>
        </div>
        {services.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No services available at the moment.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service._id}
                className="rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#007C86] hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#E6F4F3] text-[#007C86]">
                  <Stethoscope size={25} />
                </div>

                <h3 className="text-xl font-semibold text-gray-900">
                  {service.service_name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">
                  {service.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-lg font-bold text-[#007C86]">
                    ₹{service.price}
                  </span>

                  <span className="flex items-center gap-1 text-sm text-gray-500">
                    <Clock size={16} />
                    {service.duration} min
                  </span>
                </div>

                <Link
                  to={`/services/${service._id}`}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#007C86] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#00656D]"
                >
                  View Details
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-semibold text-[#007C86] hover:underline"
          >
            View All Services
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ServiceContent;
