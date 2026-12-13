import { Clock, ArrowRight, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";

function ServiceContent({ services = [] }) {
  return (
    
      <section className="mx-auto max-w-7xl py-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#00858B]">
            Explore CareBook
          </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Available healthcare services
          </h2>
           <p className="mt-2 text-sm text-slate-500">
            Find the right consultation for your health needs.
          </p>
          </div>
           <span className="hidden rounded-full bg-[#E8F6F5] px-4 py-2 text-sm font-medium text-[#007C86] sm:block">
          {services.length} Services
           </span>
        </div>
        {services.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No services available at the moment.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service._id}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A5DAD7] hover:shadow-xl"
              >
                <div className="mb-6 flex  items-center justify-between ">
                 <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F6F5] text-[#00858B] transition-colors group-hover:bg-[#00858B] group-hover:text-white">
                  <Stethoscope size={25} />
                  </div>
                 <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500">
                     Healthcare
                 </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  {service.service_name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">
                  {service.description}
                </p>
              <div className="my-6 border-t border-slate-100" />
                <div className="mb-5 flex items-center justify-between">
                  <div>
                   <p className="text-xs text-slate-400">Consultation fee</p>
                  <p className="mt-1 text-xl font-bold text-[#00858B]">
                    ₹{service.price}
                  </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg text-sm  bg-slate-50 px-3 py-2 text-slate-600">
                    <Clock size={16} className="text-[#00858B]" />
                    {service.duration} min
                  </div>
                </div>

                <Link
                  to={`/services/${service._id}`}
                  className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-[#00858B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#006D73]"
                >
                  View Details
                  <ArrowRight size={17} 
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </article>
            ))}
          </div>
        )}
       
      </section>
  
  );
}

export default ServiceContent;
