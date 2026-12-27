import { Link } from "react-router-dom";
import {
  Stethoscope,
  ArrowRight,
  CalendarCheck,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-[#0B2B3C]">
      <div className="relative mx-auto -top-14 max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#007C86] px-7 py-10 text-center text-white shadow-lg sm:px-12 md:flex-row md:text-left">
          <div>
            <div className="mb-3 flex items-center justify-center gap-2 md:justify-start">
              <CalendarCheck size={20} />
              <span className="text-sm font-medium text-teal-100">
                Your health journey starts here
              </span>
            </div>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to take care of your health?
            </h2>

            <p className="mt-2 text-sm leading-6 text-teal-50">
              Find the right healthcare service and book your appointment
              easily.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#007C86] transition hover:bg-teal-50"
          >
            Book Appointment
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="mb-5 inline-flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#007C86] text-white">
                <Stethoscope size={23} />
              </div>

              <span className="text-2xl font-bold tracking-tight text-white">
                Care<span className="text-[#5CC4C4]">Book</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-slate-300">
              Your health, our priority. Making healthcare appointments simpler,
              easier and more convenient for everyone.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-teal-50">
              <HeartPulse size={16} />
              Healthcare made simpler
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold text-white">Explore</h3>

            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="transition hover:text-white"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              For Patients
            </h3>

            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <Link
                  to="/register"
                  className="transition hover:text-white"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-white">
                  Patient Login
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="transition hover:text-white"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Why CareBook?
            </h3>

            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <CalendarCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-[#5CC4C4]"
                />
                <span>Easy appointment booking</span>
              </li>

              <li className="flex items-start gap-3">
                <ShieldCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-[#5CC4C4]"
                />
                <span>Convenient appointment management</span>
              </li>

              <li className="flex items-start gap-3">
                <HeartPulse
                  size={18}
                  className="mt-0.5 shrink-0 text-[#5CC4C4]"
                />
                <span>Healthcare at your convenience</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-slate-300">
            © {currentYear} CareBook. All rights reserved.
          </p>

          <p className="text-xs text-slate-300">
            Making every appointment easier.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
