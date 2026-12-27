import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSlots, deleteSlot } from "../services/slotApi";

const Slots = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const limit = 10;

  useEffect(() => {
    let ignore = false;

    getSlots(page, limit)
      .then((response) => {
        if (!ignore) {
          setSlots(response._data || []);
          setPagination(response._pagination || null);
        }
      })
      .catch((error) => {
        if (!ignore) {
          setSlots([]);
          setPagination(null);
          console.error(error);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [page, refresh]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this slot?")) {
      return;
    }

    try {
      await deleteSlot(id);
      setRefresh((prev) => prev + 1);
    } catch (error) {
      alert(error._message || "Unable to delete slot");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN");
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Slot Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage appointment slots</p>
        </div>

        <Link
          to="/slots/add"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          + Add Slot
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <p className="p-6 text-center text-gray-500">Loading slots...</p>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Start Time</th>
                <th className="px-5 py-4">End Time</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {slots.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-gray-500">
                    No slots found.
                  </td>
                </tr>
              ) : (
                slots.map((slot) => (
                  <tr key={slot._id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">{formatDate(slot.date)}</td>
                    <td className="px-5 py-4">{slot.start_time}</td>
                    <td className="px-5 py-4">{slot.end_time}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          slot.status === "available"
                            ? "bg-green-100 text-green-700"
                            : slot.status === "booked"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {slot.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-3">
                        {slot.status === "available" && (
                          <>
                            <Link
                              to={`/slots/edit/${slot._id}`}
                              className="text-blue-600 hover:underline"
                            >
                              Edit
                            </Link>

                            <button
                              onClick={() => handleDelete(slot._id)}
                              className="text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          </div>
        )}

        {!loading && pagination && (
          <div className="flex justify-between items-center px-5 py-4 border-t text-sm">
            <p className="text-gray-500">
              Showing {slots.length} of {pagination.totalRecords} slots
            </p>

            <div className="flex items-center gap-3">
              <button
                disabled={page === 1}
                onClick={() => {
                  setLoading(true);
                  setPage((prev) => prev - 1);
                }}
                className="px-3 py-1 border rounded disabled:opacity-40"
              >
                Previous
              </button>

              <span>
                Page {page} of {pagination.totalPages}
              </span>

              <button
                disabled={page >= pagination.totalPages}
                onClick={() => {
                  setLoading(true);
                  setPage((prev) => prev + 1);
                }}
                className="px-3 py-1 border rounded disabled:opacity-40"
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

export default Slots;
