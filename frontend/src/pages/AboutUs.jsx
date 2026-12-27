
import { Link } from "react-router-dom";
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Users,
  Clock3,
  Stethoscope,
  CheckCircle2,
} from "lucide-react";
import teamImage from "@/assets/images/about_team.webp";
import nurseImage from "@/assets/images/about_nurse.webp";
import hospitalImage from "@/assets/images/about_hospital.webp";

const values = [
  {
    icon: HeartPulse,
    title: "Patient-centred care",
    text: "We believe every healthcare journey should begin with understanding, compassion and respect.",
  },
  {
    icon: ShieldCheck,
    title: "Trust and privacy",
    text: "We value a safe and dependable experience when managing your healthcare appointments.",
  },
  {
    icon: Users,
    title: "Accessible healthcare",
    text: "We want to make it easier for people to discover services and arrange consultations.",
  },
  {
    icon: Clock3,
    title: "Convenience matters",
    text: "Simple booking and appointment management help make your day a little easier.",
  },
];

function About() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">

      <section className="bg-[#EAF5F7] px-5 pb-52 pt-16 text-center md:pb-64 md:pt-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#007C86]">
          About CareBook
        </p>

        <h1 className="mt-4 text-5xl font-bold tracking-tight text-slate-900 lg:text-7xl">
          Better Care. <span className="text-[#007C86]">Better Living.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Your health deserves attention, care and convenience. CareBook makes
          it easier to discover healthcare services and manage your
          appointments in one place.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl bg-[#007C86] px-6 py-3.5 font-semibold text-white transition hover:bg-[#00656D]"
          >
            Explore Services <ArrowRight size={18} />
          </Link>

          <Link
            to="/contact"
            className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-[#007C86] hover:text-[#007C86]"
          >
            Talk to Us
          </Link>
        </div>
      </section>

      <section className="mx-auto -mt-40 grid max-w-7xl grid-cols-2 gap-4 px-5 md:-mt-48 md:gap-6 lg:grid-cols-4 lg:px-8">
        <img
          src={teamImage}
          alt="Two doctors reviewing a patient record on a tablet"
          className="col-span-2 h-72 w-full rounded-2xl object-cover object-[70%_25%] shadow-lg md:h-96 lg:order-2 lg:h-120"
        />
        <img
          src={nurseImage}
          alt="Smiling doctor in teal scrubs"
          className="h-56 w-full rounded-2xl object-cover object-[50%_20%] shadow-lg md:h-96 lg:order-1 lg:mt-24"
        />
        <img
          src={hospitalImage}
          alt="Bright hospital corridor with seating"
          className="h-56 w-full rounded-2xl object-cover shadow-lg md:h-96 lg:order-3 lg:mt-12"
        />
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 text-center lg:py-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#007C86]">
          Who We Are
        </p>

        <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
          Bringing Convenience Into Healthcare.
        </h2>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          CareBook is an appointment booking platform created to make healthcare
          access more convenient. We bring service discovery, slot selection and
          appointment management together in one simple experience.
        </p>

        <p className="mt-4 text-lg leading-8 text-slate-600">
          Our focus is to reduce the complexity of arranging appointments and
          give patients a straightforward way to manage their healthcare
          schedules.
        </p>

        <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
          {[
            "Easy access to healthcare services",
            "Convenient appointment scheduling",
            "Simple appointment management",
            "A clean and patient-friendly platform",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl bg-[#F0F8FA] p-4"
            >
              <CheckCircle2 className="shrink-0 text-[#007C86]" size={21} />
              <span className="font-medium text-slate-700">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F0F8FA] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#007C86]">
              Our Purpose
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              What Drives Us Forward
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              We believe technology can make everyday healthcare
              tasks more accessible and convenient.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div className="rounded-2xl bg-[#007C86] p-8 text-white md:mb-16 md:p-12">
              <HeartPulse size={42} />

              <p className="mt-12 text-sm font-bold uppercase tracking-wider text-teal-50">
                Our Mission
              </p>

              <h3 className="mt-4 text-3xl font-bold">
                Making Healthcare More Accessible
              </h3>

              <p className="mt-5 leading-8 text-teal-50">
                To simplify appointment booking and provide a
                convenient platform where patients can explore
                services and manage their appointments.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm md:mt-16 md:p-12">
              <Stethoscope size={42} className="text-[#007C86]" />

              <p className="mt-12 text-sm font-bold uppercase tracking-wider text-[#007C86]">
                Our Vision
              </p>

              <h3 className="mt-4 text-3xl font-bold text-slate-900">
                A Simpler Healthcare Journey
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                To create a connected and patient-friendly
                healthcare experience where technology helps
                people manage appointments with greater ease.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#007C86]">
              Our Values
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              What We Believe In
            </h2>
          </div>
          <p className="max-w-md leading-7 text-slate-600">
            The principles that shape the way we build a
            convenient and thoughtful healthcare experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200 p-6 transition hover:border-[#007C86] hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-[#E8F5F3] p-4 text-[#007C86] transition group-hover:bg-[#007C86] group-hover:text-white">
                    <Icon size={27} />
                  </div>
                  <span className="text-4xl font-bold text-slate-200">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default About;
