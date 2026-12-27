import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";
import heroImage from "../../assets/images/home_hero.webp";

function HeroSection() {
  return (
    <section className="relative flex min-h-170 items-end overflow-hidden bg-[#0B2B3C] lg:min-h-180">
      <img
        src={heroImage}
        alt="Doctor examining a young boy with his mother beside him"
        className="absolute inset-x-0 top-0 h-3/5 w-full object-cover object-[0%_20%] lg:h-full"
      />
      <div className="absolute inset-0 bg-linear-to-t from-[#0B2B3C] from-40% via-[#0B2B3C]/60 via-55% to-transparent to-85% lg:from-0% lg:via-45%" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-6 px-5 pb-28 lg:grid-cols-5 lg:items-end lg:gap-12 lg:px-8 lg:pb-32">
        <div className="lg:col-span-3">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#9FDDDC]">
            Welcome to CareBook
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Healthcare that fits your life.
          </h1>
        </div>

        <div className="lg:col-span-2">
          <p className="max-w-lg text-base leading-7 text-slate-100 sm:text-lg">
            Discover services, find a convenient slot and book your visit in
            just a few clicks.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-[#007C86] px-6 py-3.5 font-semibold text-white transition hover:bg-[#00656D]"
            >
              <CalendarDays size={18} />
              Book Appointment
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center rounded-xl border border-white/60 px-6 py-3.5 font-semibold text-white transition hover:bg-white hover:text-slate-900"
            >
              About CareBook
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
