import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createService, getServiceDetails, updateService } from "../services/serviceApi";

function ServiceForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    service_name: "",
    description: "",
    price: "",
    duration: "",
  });
  const [image, setImage] = useState(null);
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
  event.preventDefault();

  try {
    const serviceData = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      serviceData.append(key, value);
    });

    if (image) {
      serviceData.append("image", image);
    }

    let response;
    if (isEditMode) {
      response = await updateService(id, serviceData);
    } else {
      response = await createService(serviceData);
    }
    if (response._status) {
      alert(response._message);
      navigate("/services");
    } else {
      alert(response._message);
    }
  } catch (error) {
    alert(error._message || "Something went wrong");
  }
};

useEffect(() => {
  if (!id) return;
  const fetchServiceDetails = async () => {
    try {
      const response = await getServiceDetails(id);
      if (response._status) {
        const service = response._data;
        setFormData({
          service_name: service.service_name,
          description: service.description,
          price: service.price,
          duration: service.duration,
        });
      }
    } catch (error) {
      console.error("Failed to fetch service:", error);
    }
  };
  fetchServiceDetails();
}, [id]);


  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          {isEditMode ? "Edit Service" : "Add Service"}
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          {isEditMode
            ? "Update the healthcare service details."
            : "Add a new healthcare service to CareBook."}
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Service Name
          </label>
          <input
            type="text"
            name="service_name"
            value={formData.service_name}
            onChange={handleChange}
            placeholder="Enter service name"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter service description"
            rows="4"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>
        <div>
         <label className="mb-2 block text-sm font-medium text-slate-700">
            Service Image
         </label>
         <input
          type="file"
          name="image"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="w-full rounded-lg border border-slate-300 p-2"
        />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Price (₹)
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              min="0"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Duration (minutes)
            </label>
            <input
              type="number"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="Enter duration"
              min="1"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/services")}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            {isEditMode ? "Update Service" : "Add Service"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ServiceForm;
