import { useEffect, useState } from "react";
import {
  changeServiceStatus,
  deleteService,
  getServices,
} from "../services/serviceApi";
import { Link } from "react-router-dom";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getServices({
        page: page,
        limit: 15,
        service_name: search,
      });

      if (response._status) {
        setServices(response._data);
        setPagination(response._paginate);
      } else {
        setServices([]);
      }
    } catch (error) {
      setError(error._message || "Failed to fetch services");
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?",
    );

    if (!confirmDelete) return;

    try {
      const response = await deleteService(id);

      if (response._status) {
        alert(response._message);
        fetchServices();
      } else {
        alert(response._message);
      }
    } catch (error) {
      alert(error._message || "Failed to delete service");
    }
  };

  const handleChangeStatus = async (id) => {
    try {
      const response = await changeServiceStatus(id);

      if (response._status) {
        fetchServices();
      } else {
        alert(response._message);
      }
    } catch (error) {
      alert(error._message || "Failed to change service status");
    }
  };
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getServices({
          page,
          limit: 15,
          service_name: search.trim(),
        });

        setServices(response._data || []);
        setPagination(response._paginate || {});
      } catch (error) {
        setServices([]);
        setPagination(error._paginate || {});
        setError(
          error._message === "No record found"
            ? ""
            : error._message || "Failed to fetch services",
        );
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [search, page]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Services</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage all healthcare services offered by CareBook.
          </p>
        </div>
        <Link
          to="/services/add"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Add Service
        </Link>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <input
          type="text"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Search services..."
          className="w-full max-w-sm rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-5 py-4 font-semibold">Service Name</th>
                <th className="px-5 py-4 font-semibold">Description</th>
                <th className="px-5 py-4 font-semibold">Price</th>
                <th className="px-5 py-4 font-semibold">Duration</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-slate-500">
                    Loading services...
                  </td>
                </tr>
              )}
              {!loading && error && (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-red-500">
                    {error}
                  </td>
                </tr>
              )}
              {!loading &&
                !error &&
                services.map((service) => (
                  <tr key={service._id} className="border-t border-slate-100">
                    <td className="px-5 py-4 font-medium text-slate-800">
                      {service.service_name}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {service.description}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      ₹{service.price}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {service.duration} mins
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => handleChangeStatus(service._id)}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          service.status
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {service.status ? "Active" : "Inactive"}
                      </button>
                    </td>

                    <td className="px-5 py-4">
                      <Link
                        to={`/services/edit/${service._id}`}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(service._id)}
                        className="ml-3 text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {!loading && !error && (
          <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4">
            <p className="text-sm text-slate-500">
              Showing {services.length} of {pagination.total_records || 0}{" "}
              services
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage((prev) => prev - 1)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-sm font-medium text-slate-600">
                Page {pagination.current_page || 1} of{" "}
                {pagination.total_pages || 1}
              </span>
              <button
                type="button"
                disabled={page >= (pagination.total_pages || 1)}
                onClick={() => setPage((prev) => prev + 1)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Services;
