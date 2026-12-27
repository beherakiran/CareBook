import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { getServiceImage, handleImageError } from "@/lib/serviceImage";

function ServiceContent({ services = [] }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#007C86]">
          Explore CareBook
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Available healthcare services
        </h2>
        <p className="mt-3 text-slate-600">
          Find the right consultation for your health needs.
        </p>
      </div>

      {services.length === 0 ? (
        <p className="py-10 text-center text-slate-500">
          No services available at the moment.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service._id}
              to={`/services/${service._id}`}
              className="group relative flex h-96 items-end overflow-hidden rounded-2xl bg-[#0B2B3C] shadow-sm transition hover:shadow-xl"
            >
              <img
                src={getServiceImage(service.image)}
                alt={service.service_name}
                onError={handleImageError}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0B2B3C] via-[#0B2B3C]/50 via-45% to-transparent to-75%" />

              <div className="relative w-full p-6 text-white">
                <h3 className="text-2xl font-bold">{service.service_name}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-200">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-4 text-sm font-semibold">
                  <span>₹{service.price}</span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={16} />
                    {service.duration} min
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-10 text-center">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 rounded-xl border border-[#007C86] px-6 py-3 font-semibold text-[#007C86] transition hover:bg-[#007C86] hover:text-white"
        >
          View All Services
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

export default ServiceContent;
