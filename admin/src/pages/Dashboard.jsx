import {CalendarDays,Clock,CheckCircle,Users} from "lucide-react";
import { useEffect, useState } from "react";
import { getDashboardStats , getRecentAppointments} from "../services/dashboardApi";

function Dashboard() {
 const [stats, setStats] = useState({
    totalAppointments: 0,
    pendingAppointments: 0,
    completedAppointments: 0,
    totalPatients: 0,
  });

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

 useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsResponse, appointmentsResponse] = await Promise.all([
          getDashboardStats(),
          getRecentAppointments(),
        ]);

        if (statsResponse._status) {
          setStats(statsResponse._data);
        } else {
          setError(statsResponse._message);
        }

        if (appointmentsResponse._status) {
          setAppointments(appointmentsResponse._data);
        } else {
          setError(appointmentsResponse._message);
        }
      } catch (error) {
        setError(
          error._message || "Failed to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statCards = [
    {
      title: "Total Appointments",
      value: stats.totalAppointments,
      icon: CalendarDays,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Pending Appointments",
      value: stats.pendingAppointments,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      title: "Completed Appointments",
      value: stats.completedAppointments,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Total Patients",
      value: stats.totalPatients,
      icon: Users,
      color: "text-teal-600",
      bg: "bg-teal-50",
    },
  ];

   const getStatusStyle = (status) => {
    const styles = {
      booked: "bg-blue-50 text-blue-700",
      completed: "bg-green-50 text-green-700",
      cancelled: "bg-red-50 text-red-700",
      "no-show": "bg-amber-50 text-amber-700",
    };

    return styles[status] || "bg-slate-100 text-slate-600";
  };

   const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };
  return (
      <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Dashboard Overview
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Welcome to your CareBook administration dashboard.
        </p>
      </div>
        {loading ? (
        <p className="text-slate-500">Loading dashboard...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : ( 
        <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    {item.title}
                  </p>

                  <h3 className="mt-2 text-3xl font-bold text-slate-800">
                    {item.value}
                  </h3>
                </div>

                <div className={`rounded-lg p-3 ${item.bg}`}>
                  <Icon size={24} className={item.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-6 py-4">
              <h3 className="text-lg font-semibold text-slate-800">
                Recent Appointments
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Latest five appointments in CareBook
              </p>
            </div>

            {appointments.length === 0 ? (
              <p className="p-6 text-center text-slate-500">
                No appointments found.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Patient</th>
                      <th className="px-6 py-4 font-semibold">Service</th>
                      <th className="px-6 py-4 font-semibold whitespace-nowrap">Date</th>
                      <th className="px-6 py-4 font-semibold whitespace-nowrap">Time</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {appointments.map((appointment) => (
                      <tr key={appointment._id} className="hover:bg-slate-50">
                        <td className="px-6 py-4">
                          <p className="font-medium text-slate-800">
                            {appointment.user_id?.name || "Unknown"}
                          </p>
                          <p className="text-xs text-slate-500">
                            {appointment.user_id?.email || ""}
                          </p>
                        </td>

                        <td className="px-6 py-4  text-slate-700">
                          {appointment.service_id?.service_name || "N/A"}
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-slate-700">
                          {appointment.slot_id?.date
                            ? formatDate(appointment.slot_id.date)
                            : "N/A"}
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-slate-700">
                          {appointment.slot_id
                            ? `${appointment.slot_id.start_time} - ${appointment.slot_id.end_time}`
                            : "N/A"}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(
                              appointment.appointment_status
                            )}`}
                          >
                            {appointment.appointment_status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Dashboard