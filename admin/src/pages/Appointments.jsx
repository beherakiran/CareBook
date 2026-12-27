import { useEffect, useState } from "react";
import {
  getAppointments,
  updateAppointmentStatus,
} from "../services/appointmentApi";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [refresh, setRefresh] = useState(0);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    appointment_status: "",
    date: "",
  });

  const limit = 10;

  useEffect(() => {
    let ignore = false;

    const fetchAppointments = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await getAppointments(page, limit, filters);

        if (!ignore) {
          setAppointments(response._data || []);
          setPagination(response._pagination || null);
        }
      } catch (error) {
        if (!ignore) {
          setAppointments([]);
          setPagination(error._pagination || null);

          if (error._status === false) {
            setError(error._message || "Unable to fetch appointments");
          } else {
            setError("Something went wrong while fetching appointments.");
          }
        }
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
  }, [page, filters, refresh]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPage(1);
  };

  const clearFilters = () => {
    setFilters({
      appointment_status: "",
      date: "",
    });
    setPage(1);
  };

  const handleStatusUpdate = async (id, status) => {
    const message =
      status === "completed"
        ? "Mark this appointment as completed?"
        : "Mark this appointment as no-show?";

    if (!window.confirm(message)) {
      return;
    }

    try {
      setUpdatingId(id);

      await updateAppointmentStatus(id, status);

      setRefresh((prev) => prev + 1);
    } catch (error) {
      alert(error._message || "Unable to update appointment status");
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "booked":
        return "bg-blue-100 text-blue-700";

      case "completed":
        return "bg-green-100 text-green-700";

      case "cancelled":
        return "bg-red-100 text-red-700";

      case "no-show":
        return "bg-orange-100 text-orange-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Appointment Management
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          View and manage patient appointments
        </p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-6">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex-1 min-w-44">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Appointment Status
            </label>

            <select
              name="appointment_status"
              value={filters.appointment_status}
              onChange={handleFilterChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Statuses</option>
              <option value="booked">Booked</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="no-show">No-show</option>
            </select>
          </div>

          <div className="flex-1 min-w-44">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Appointment Date
            </label>

            <input
              type="date"
              name="date"
              value={filters.date}
              onChange={handleFilterChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={clearFilters}
            className="px-4 py-2.5 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-5 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <p className="p-8 text-center text-gray-500">
            Loading appointments...
          </p>
        ) : (
          <div className="w-0 min-w-full overflow-x-auto">
            <table className="w-full min-w-5xl text-sm text-left">
              <thead className="bg-gray-50 text-gray-600 whitespace-nowrap">
                <tr>
                  <th className="px-5 py-4">Patient</th>
                  <th className="px-5 py-4 min-w-48">Service</th>
                  <th className="px-5 py-4">Appointment Date</th>
                  <th className="px-5 py-4">Time</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 w-40">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {appointments.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-10 text-gray-500">
                      No appointments found.
                    </td>
                  </tr>
                ) : (
                  appointments.map((appointment) => (
                    <tr key={appointment._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {appointment.user_id?.name || "N/A"}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {appointment.user_id?.email || "N/A"}
                        </p>

                        <p className="text-xs text-gray-500">
                          {appointment.user_id?.mobile_number || ""}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-700">
                          {appointment.service_id?.service_name || "N/A"}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {appointment.service_id?.duration
                            ? `${appointment.service_id.duration} mins`
                            : "N/A"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-gray-700 whitespace-nowrap">
                        {formatDate(appointment.slot_id?.date)}
                      </td>

                      <td className="px-5 py-4 text-gray-700 whitespace-nowrap">
                        {appointment.slot_id
                          ? `${appointment.slot_id.start_time} - ${appointment.slot_id.end_time}`
                          : "N/A"}
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-700">
                        {appointment.service_id?.price != null
                          ? `₹${appointment.service_id.price}`
                          : "N/A"}
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                            appointment.appointment_status,
                          )}`}
                        >
                          {appointment.appointment_status}
                        </span>
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap">
                        {appointment.appointment_status === "booked" ? (
                          <div className="flex flex-col gap-2">
                            <button
                              disabled={updatingId === appointment._id}
                              onClick={() =>
                                handleStatusUpdate(appointment._id, "completed")
                              }
                              className="text-green-600 hover:underline text-left disabled:opacity-50"
                            >
                              {updatingId === appointment._id
                                ? "Updating..."
                                : "Complete"}
                            </button>

                            <button
                              disabled={updatingId === appointment._id}
                              onClick={() =>
                                handleStatusUpdate(appointment._id, "no-show")
                              }
                              className="text-orange-600 hover:underline text-left disabled:opacity-50"
                            >
                              Mark No-show
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-xs">
                            No actions
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {!loading && pagination && pagination.totalRecords > 0 && (
          <div className="flex flex-wrap justify-between items-center gap-3 px-5 py-4 border-t text-sm">
            <p className="text-gray-500">
              Showing {appointments.length} of {pagination.totalRecords}{" "}
              appointments
            </p>

            <div className="flex items-center gap-3">
              <button
                disabled={page <= 1}
                onClick={() => setPage((prev) => prev - 1)}
                className="px-3 py-1.5 border rounded-lg disabled:opacity-40 hover:bg-gray-50"
              >
                Previous
              </button>

              <span className="text-gray-600">
                Page {page} of {pagination.totalPages}
              </span>

              <button
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="px-3 py-1.5 border rounded-lg disabled:opacity-40 hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;
