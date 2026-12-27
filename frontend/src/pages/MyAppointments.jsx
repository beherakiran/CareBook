import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  Stethoscope,
  XCircle,
  RefreshCw,
} from "lucide-react";

import {
  getMyAppointments,
  cancelAppointment,
} from "@/services/appointmentApi";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";


function MyAppointments() {
   const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
  let ignore = false;

  const fetchAppointments = async () => {
    try {
      const response = await getMyAppointments();

      if (ignore) return;

      if (response._status) {
        setAppointments(response._data || []);
        setError("");
      } else {
        setAppointments([]);
        setError(response._message || "Unable to fetch appointments.");
      }
    } catch (err) {
      if (ignore) return;

      setAppointments([]);
      setError(
        err._message || "Unable to load your appointments. Please try again."
      );
    } finally {
      if (!ignore) {
        setLoading(false);
      }
    }
  };

  fetchAppointments();

  return () => {
    ignore = true;
  };
}, []);

const fetchAppointments = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await getMyAppointments();

    if (response._status) {
      setAppointments(response._data || []);
    } else {
      setAppointments([]);
      setError(response._message || "Unable to fetch appointments.");
    }
  } catch (err) {
    setAppointments([]);
    setError(err._message || "Unable to load appointments.");
  } finally {
    setLoading(false);
  }
};

  const handleCancel = async () => {
    if (!selectedAppointment) return;

    try {
      setCancelling(true);
      setError("");
      setMessage("");

      const response = await cancelAppointment(selectedAppointment._id);

      if (response._status) {
        setMessage("Your appointment has been cancelled successfully.");
        setSelectedAppointment(null);
        await fetchAppointments();
      } else {
        setError(response._message || "Unable to cancel appointment.");
      }
    } catch (err) {
      setError(err._message || "Something went wrong while cancelling.");
    } finally {
      setCancelling(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    const styles = {
      booked: "bg-blue-50 text-blue-700 border-blue-200",
      completed: "bg-green-50 text-green-700 border-green-200",
      cancelled: "bg-red-50 text-red-700 border-red-200",
      "no-show": "bg-orange-50 text-orange-700 border-orange-200",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  const canCancel = (appointment) => {
    if (appointment.appointment_status !== "booked") return false;
    if (!appointment.slot_id?.date) return false;

    const slotDate = new Date(appointment.slot_id.date);
    const today = new Date();

    slotDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    return slotDate >= today;
  };

  return (
      <section className="page-band min-h-screen px-4 py-14">
      <div className="mx-auto max-w-5xl">

        {/* Page heading */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-50">
            CareBook Healthcare
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            My Appointments
          </h1>

          <p className="mt-3 text-teal-50">
            View and manage your healthcare appointments.
          </p>
        </div>

        {/* Success alert */}
        {message && (
          <Alert className="mb-6 border-green-200 bg-green-50 text-green-800">
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        )}

        {/* Error alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertTitle>Something went wrong</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Loading skeleton */}
        {loading ? (
          <div className="space-y-5">
            {[1, 2, 3].map((item) => (
              <Card key={item}>
                <CardContent className="space-y-5 p-6">
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-12 w-12 rounded-xl" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-48" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                    <Skeleton className="h-7 w-20 rounded-full" />
                  </div>
                  <Separator />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : appointments.length === 0 ? (

          /* Empty state */
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="flex flex-col items-center px-6 py-16 text-center">
              <CalendarDays size={45} className="text-[#007C86]" />

              <h2 className="mt-5 text-xl font-bold text-slate-800">
                No appointments found
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                You haven't booked any appointments yet.
              </p>

              <Link
                to="/services"
                className="mt-6 rounded-xl bg-[#007C86] px-6 py-3 font-semibold text-white transition hover:bg-[#00656D]"
              >
                Explore Services
              </Link>
            </CardContent>
          </Card>

        ) : (

          /* Appointment list */
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-teal-50">
                Total appointments: {appointments.length}
              </p>

              <Button
                variant="outline"
                size="sm"
                onClick={fetchAppointments}
                className="gap-2"
              >
                <RefreshCw size={15} />
                Refresh
              </Button>
            </div>

            {appointments.map((appointment) => (
              <Card
                key={appointment._id}
                className="rounded-2xl shadow-sm transition hover:shadow-lg"
              >
                <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F6F5] text-[#007C86]">
                      <Stethoscope size={24} />
                    </div>

                    <div>
                      <CardTitle className="text-lg font-bold text-slate-900">
                        {appointment.service_id?.service_name ||
                          "Healthcare Service"}
                      </CardTitle>

                      <p className="mt-1 text-sm text-slate-500">
                        Consultation fee: ₹
                        {appointment.service_id?.price ?? "N/A"}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant="outline"
                    className={`shrink-0 capitalize ${getStatusStyle(
                      appointment.appointment_status
                    )}`}
                  >
                    {appointment.appointment_status}
                  </Badge>
                </CardHeader>

                <CardContent>
                  <Separator className="mb-5" />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-xl bg-[#F0F8FA] p-4">
                      <CalendarDays
                        size={20}
                        className="text-[#007C86]"
                      />

                      <div>
                        <p className="text-xs text-slate-500">
                          Appointment Date
                        </p>

                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {formatDate(appointment.slot_id?.date)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl bg-[#F0F8FA] p-4">
                      <Clock size={20} className="text-[#007C86]" />

                      <div>
                        <p className="text-xs text-slate-500">
                          Appointment Time
                        </p>

                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {appointment.slot_id?.start_time || "--"} -{" "}
                          {appointment.slot_id?.end_time || "--"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {canCancel(appointment) && (
                    <div className="mt-6 flex justify-end">
                      <Button
                        variant="outline"
                        className="gap-2 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                        onClick={() =>
                          setSelectedAppointment(appointment)
                        }
                      >
                        <XCircle size={17} />
                        Cancel Appointment
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Cancellation confirmation */}
      <AlertDialog
        open={!!selectedAppointment}
        onOpenChange={(open) => {
          if (!open && !cancelling) {
            setSelectedAppointment(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Cancel this appointment?
            </AlertDialogTitle>

            <AlertDialogDescription>
              Are you sure you want to cancel your appointment for{" "}
              <strong>
                {selectedAppointment?.service_id?.service_name}
              </strong>
              ? This action will release the selected time slot.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={cancelling}>
              Keep Appointment
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={(event) => {
                event.preventDefault();
                handleCancel();
              }}
              disabled={cancelling}
              className="bg-red-600 hover:bg-red-700"
            >
              {cancelling ? "Cancelling..." : "Yes, Cancel"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

export default MyAppointments;