import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, CheckCircle2 } from "lucide-react";
import heroImage from "../../assets/images/hero_bgImg.webp";

function HeroSection() {
  return (
    <section className="relative flex min-h-155 items-center overflow-hidden bg-[#cddde0]">
      <div
        className="absolute inset-0 bg-cover bg-center
           md:bg-size-[100%_auto]
           md:bg-no-repeat
          md:bg-[#EFF8FA]"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundPosition: "center 35%",
        }}
      />

      <div className="absolute inset-0 bg-linear-to-r from-white via-white/70 via-45% to-white/10" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 lg:px-8">
        <div className="max-w-xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#007C86]">
            Welcome to CareBook
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Healthcare that
            <span className="block text-[#007C86]">fits your life.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
            Your healthcare journey, made simpler. Discover services, find
            convenient appointment slots, and book your visit with just a few
            clicks.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-[#007C86] px-6 py-3.5 font-semibold text-white transition hover:bg-[#00656D]"
            >
              <CalendarDays size={18} />
              Book Appointment
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white/90 px-6 py-3.5 font-semibold text-gray-700 transition hover:border-[#007C86] hover:text-[#007C86]"
            >
              Explore Services
            </Link>
          </div>

          {/* Highlights */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-[#007C86]" />
              Easy Online Booking
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-[#007C86]" />
              Manage Appointments
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
