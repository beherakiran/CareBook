import axios from "axios";

const api_URL = import.meta.env.VITE_api_URL;

const getToken = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
  },
});

export const getAppointments = async (page = 1, limit = 10, filters = {}) => {
  try {
    const response = await axios.get(`${api_URL}/appointment/view`, {
      ...getToken(),
      params: {
        page,
        limit,
        ...(filters.appointment_status && {
          appointment_status: filters.appointment_status,
        }),
        ...(filters.date && {
          date: filters.date,
        }),
      },
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const updateAppointmentStatus = async (id, appointment_status) => {
  try {
    const response = await axios.patch(
      `${api_URL}/appointment/updateStatus/${id}`,
      { appointment_status },
      getToken(),
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
