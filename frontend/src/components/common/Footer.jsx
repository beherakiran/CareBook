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
    <footer className="bg-[#F3F7F6]">
      <div className="mx-auto max-w-7xl px-5 pt-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#007C86] px-7 py-9 text-center text-white sm:px-10 md:flex-row md:text-left">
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
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#007C86] transition hover:bg-teal-50"
          >
            Book Appointment
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="mb-5 inline-flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#007C86] text-white">
                <Stethoscope size={23} />
              </div>

              <span className="text-2xl font-bold tracking-tight text-gray-800">
                Care<span className="text-[#007C86]">Book</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-500">
              Your health, our priority. Making healthcare appointments simpler,
              easier and more convenient for everyone.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#007C86]">
              <HeartPulse size={16} />
              Healthcare made simpler
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold text-gray-800">Explore</h3>

            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <Link to="/" className="transition hover:text-[#007C86]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="transition hover:text-[#007C86]"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#007C86]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#007C86]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold text-gray-800">
              For Patients
            </h3>

            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <Link
                  to="/register"
                  className="transition hover:text-[#007C86]"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-[#007C86]">
                  Patient Login
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="transition hover:text-[#007C86]"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold text-gray-800">
              Why CareBook?
            </h3>

            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-start gap-3">
                <CalendarCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-[#007C86]"
                />
                <span>Easy appointment booking</span>
              </li>

              <li className="flex items-start gap-3">
                <ShieldCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-[#007C86]"
                />
                <span>Convenient appointment management</span>
              </li>

              <li className="flex items-start gap-3">
                <HeartPulse
                  size={18}
                  className="mt-0.5 shrink-0 text-[#007C86]"
                />
                <span>Healthcare at your convenience</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gray-200 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-gray-500">
            © {currentYear} CareBook. All rights reserved.
          </p>

          <p className="text-xs text-gray-400">
            Making every appointment easier.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
