import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { getServiceImage, handleImageError } from "@/lib/serviceImage";

function ServiceList({ services = [] }) {
  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#007C86]">
            Explore CareBook
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Available healthcare services
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Find the right consultation for your health needs.
          </p>
        </div>
        <span className="hidden shrink-0 rounded-full bg-[#DDF1F0] px-4 py-2 text-sm font-medium text-[#00656D] sm:block">
          {services.length} {services.length === 1 ? "Service" : "Services"}
        </span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {services.map((service) => (
          <article
            key={service._id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#A5DAD7] hover:shadow-lg"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#E6F4F3]">
              <img
                src={getServiceImage(service.image)}
                alt={service.service_name}
                loading="lazy"
                onError={handleImageError}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm">
                <Clock size={16} className="text-[#007C86]" />
                {service.duration} min
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold text-slate-900">
                {service.service_name}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                {service.description}
              </p>

              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                  <div>
                    <p className="text-xs text-slate-500">Consultation fee</p>
                    <p className="mt-1 text-2xl font-bold text-[#007C86]">
                      ₹{service.price}
                    </p>
                  </div>
                  <Link
                    to={`/services/${service._id}`}
                    className="flex items-center gap-2 rounded-xl bg-[#007C86] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#00656D]"
                  >
                    View Details
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export default ServiceList;
