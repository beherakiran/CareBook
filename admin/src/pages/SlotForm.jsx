import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createSlot, getSlotDetails, updateSlot } from "../services/slotApi";

const SlotForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    date: "",
    start_time: "",
    end_time: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      const fetchSlot = async () => {
        try {
          setLoading(true);

          const response = await getSlotDetails(id);

          const slot = response._data;

          setFormData({
            date: slot.date ? slot.date.split("T")[0] : "",
            start_time: slot.start_time || "",
            end_time: slot.end_time || "",
          });
        } catch (error) {
          setError(error._message || "Unable to fetch slot details");
        } finally {
          setLoading(false);
        }
      };

      fetchSlot();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      if (id) {
        await updateSlot(id, formData);
      } else {
        await createSlot(formData);
      }

      navigate("/slots");
    } catch (error) {
      setError(error._message || "Unable to save slot");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          {id ? "Edit Slot" : "Add New Slot"}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          {id
            ? "Update appointment slot details"
            : "Create a new appointment slot"}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {error && (
          <div className="mb-5 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
            {error}
          </div>
        )}

        {loading && id ? (
          <p className="text-center py-6 text-gray-500">
            Loading slot details...
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Slot Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Start Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Time
              </label>
              <input
                type="time"
                name="start_time"
                value={formData.start_time}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* End Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Time
              </label>
              <input
                type="time"
                name="end_time"
                value={formData.end_time}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <button
                type="button"
                onClick={() => navigate("/slots")}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50"
              >
                {loading ? "Saving..." : id ? "Update Slot" : "Create Slot"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default SlotForm;
