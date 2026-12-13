import { useEffect, useState } from "react";
import { getAllServices } from "@/services/serviceApi";
import { getAllSlots } from "@/services/slotApi";
import { bookAppointment } from "@/services/appointmentApi";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";

function AppointmentBooking() {
  const [services, setServices] = useState([]);
  const [slots, setSlots] = useState([]);

  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState();
  const [selectedSlot, setSelectedSlot] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [booking, setBooking] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");

  useEffect(() => {
    const fetchBookingData = async () => {
      try {
        setLoading(true);
        setError("");
        const [serviceResponse, slotResponse] = await Promise.all([
          getAllServices(),
          getAllSlots(),
        ]);
        console.log("Services response:", serviceResponse);
        console.log("Slots response:", slotResponse);
        if (serviceResponse._status) {
          setServices(serviceResponse._data || []);
        } else {
          setError(serviceResponse._message || "Unable to load services.");
        }
        if (slotResponse._status) {
          setSlots(slotResponse._data || []);
        } else {
          setError(slotResponse._message || "Unable to load available slots.");
        }
      } catch (error) {
        setError(error._message || "Unable to load booking Information");
      } finally {
        setLoading(false);
      }
    };
    fetchBookingData();
  }, []);

  const filteredSlots = selectedDate
    ? slots.filter((slot) => {
        const slotDate = new Date(slot.date);

        return (
          slotDate.getFullYear() === selectedDate.getFullYear() &&
          slotDate.getMonth() === selectedDate.getMonth() &&
          slotDate.getDate() === selectedDate.getDate()
        );
      })
    : [];
  const handleBooking = async () => {
    if (!selectedService || !selectedDate || !selectedSlot) {
      setBookingMessage("Please select a service, date and time slot.");
      return;
    }

    try {
      setBooking(true);
      setBookingMessage("");

      const response = await bookAppointment({
        service_id: selectedService,
        slot_id: selectedSlot,
      });

      if (response._status) {
        setBookingMessage("Appointment booked successfully!");
        setSelectedService("");
        setSelectedDate(undefined);
        setSelectedSlot("");
      } else {
        setBookingMessage(response._message || "Unable to book appointment.");
      }
    } catch (error) {
      setBookingMessage(
        error._message || "Something went wrong. Please try again.",
      );
    } finally {
      setBooking(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F0F8FA] px-4 py-12">
      <div className="mx-auto max-w-5xl">
        {/* Page heading */}
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#007C86]">
            CareBook Healthcare
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Book Your Appointment
          </h1>

          <p className="mt-3 text-slate-600">
            Choose your healthcare service and preferred time.
          </p>
        </div>

        {/* Booking card */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle>Appointment Details</CardTitle>
            <CardDescription>
              Complete the following steps to book your consultation.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8">
            {loading ? (
              <p className="text-center text-slate-500">
                Loading booking information...
              </p>
            ) : error ? (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            ) : (
              <>
                {/* Service selection */}
                <div>
                  <h2 className="mb-3 text-lg font-semibold text-slate-800">
                    1. Select a Service
                  </h2>

                  <Select
                    value={selectedService}
                    onValueChange={(value) => {
                      setSelectedService(value);
                      setSelectedDate(undefined);
                      setSelectedSlot("");
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choose a healthcare service" />
                    </SelectTrigger>

                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service._id} value={service._id}>
                          {service.service_name} - ₹{service.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date selection */}
                <div>
                  <h2 className="mb-3 text-lg font-semibold text-slate-800">
                    2. Select Appointment Date
                  </h2>

                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => {
                      setSelectedDate(date);
                      setSelectedSlot("");
                    }}
                    disabled={(date) => {
                      return (
                        date < new Date(new Date().setHours(0, 0, 0, 0)) ||
                        !slots.some((slot) => {
                          const slotDate = new Date(slot.date);

                          return (
                            slotDate.getFullYear() === date.getFullYear() &&
                            slotDate.getMonth() === date.getMonth() &&
                            slotDate.getDate() === date.getDate()
                          );
                        })
                      );
                    }}
                    className="rounded-md border mx-auto"
                  />
                </div>

                {/* Time selection */}
                <div>
                  <h2 className="mb-3 text-lg font-semibold text-slate-800">
                    3. Select Available Time
                  </h2>

                  {!selectedDate ? (
                    <p className="text-sm text-slate-500">
                      Please select an appointment date first.
                    </p>
                  ) : filteredSlots.length === 0 ? (
                    <p className="text-sm text-slate-500">
                      No available slots for this date.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {filteredSlots.map((slot) => (
                        <Button
                          key={slot._id}
                          type="button"
                          variant={
                            selectedSlot === slot._id ? "default" : "outline"
                          }
                          onClick={() => setSelectedSlot(slot._id)}
                          className={
                            selectedSlot === slot._id
                              ? "bg-[#007C86] hover:bg-[#00656D]"
                              : "border-[#007C86] text-[#007C86]"
                          }
                        >
                          {slot.start_time} - {slot.end_time}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
                {bookingMessage && (
                  <p className="text-center text-sm text-[#007C86]">
                    {bookingMessage}
                  </p>
                )}
                <Button
                  className="w-full bg-[#007C86] hover:bg-[#00656D]"
                  onClick={handleBooking}
                  disabled={booking}
                >
                  {booking ? "Confirming..." : "Confirm Appointment"}
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default AppointmentBooking;
