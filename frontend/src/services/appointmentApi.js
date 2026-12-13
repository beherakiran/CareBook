
import axios from "axios";
const api_URL = import.meta.env.VITE_api_URL;

const getAuthToken = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const bookAppointment = async (bookingData) => {
  try {
    const response = await axios.post(
      `${api_URL}/api/website/user/appointment/bookAppointment`,
      bookingData,
      getAuthToken()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getMyAppointments = async () => {
  try {
    const response = await axios.post(
      `${api_URL}/api/website/user/appointment/myAppointments`,
      {},
      getAuthToken()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const cancelAppointment = async (appointmentId) => {
  try {
    const response = await axios.patch(
      `${api_URL}/api/website/user/appointment/cancelAppointment/${appointmentId}`,
      {},
      getAuthToken()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
