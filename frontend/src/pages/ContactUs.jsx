import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  HeartPulse,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import receptionImage from "@/assets/images/contact_reception.webp";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "Email Support",
      description: "For general enquiries and assistance",
      value: "hello@carebook.example",
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "For appointment-related assistance",
      value: "+91 XXXXX XXXXX",
    },
    {
      icon: MapPin,
      title: "Our Location",
      description: "Healthcare support and assistance",
      value: "Bengaluru, Karnataka, India",
    },
    {
      icon: Clock,
      title: "Support Hours",
      description: "We are here to help",
      value: "Monday – Saturday, 9 AM – 6 PM",
    },
  ];

  return (
    <main className="overflow-hidden bg-white">
      <section className="bg-[#EAF5F7] px-5 pb-56 pt-16 text-center md:pt-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#007C86]">
          We're Here to Help
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Let's Talk About <span className="text-[#007C86]">Your Healthcare.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Have a question about CareBook or need assistance with an appointment?
          Send us a message. We're happy to help make your healthcare experience
          easier.
        </p>
      </section>

      <section className="mx-auto -mt-44 max-w-7xl px-5 lg:px-8">
        <img
          src={receptionImage}
          alt="Bright clinic reception desk"
          className="h-72 w-full rounded-2xl object-cover object-[60%_50%] shadow-lg md:h-112"
        />

        <div className="relative mx-auto -mt-16 grid max-w-6xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-6 shadow-lg"
              >
                <div className="mb-5 inline-flex rounded-xl bg-[#E8F6F3] p-3 text-[#007C86]">
                  <Icon size={25} />
                </div>

                <h3 className="font-bold text-slate-900">{item.title}</h3>

                <p className="mt-2 text-sm text-slate-500">
                  {item.description}
                </p>

                <p className="mt-4 text-sm font-semibold text-[#007C86]">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-slate-200 shadow-sm lg:grid-cols-3">
          <div className="bg-[#007C86] p-8 text-white sm:p-10">
            <HeartPulse size={36} />
            <h2 className="mt-6 text-2xl font-bold">Your Well-being Matters</h2>
            <p className="mt-4 leading-7 text-teal-50">
              Whether you have a question about booking, appointments or our
              services, CareBook is designed to make your healthcare journey
              more convenient.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-10 lg:col-span-2">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              How Can We Help?
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Fill in the details below and let us know how we can assist you.
            </p>

            {submitted && (
              <div className="mt-6 flex gap-3 rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
                <CheckCircle2 size={21} className="shrink-0" />
                <p>
                  Thank you for reaching out! This contact form is currently a demo,
                  and your message has not been sent.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name" className="mb-2">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="mb-2">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="subject" className="mb-2">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="message" className="mb-2">
                  Your Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="min-h-32 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="h-12 w-full rounded-xl bg-[#007C86] text-base font-semibold hover:bg-[#00656D] sm:w-auto sm:px-8"
              >
                Send Message
                <Send size={18} />
              </Button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
