import axios from "axios";
const api_URL = import.meta.env.VITE_api_URL;

export const getDashboardStats = async () => {
  try {
    const response = await axios.get(
      `${api_URL}/dashboard/stats`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};


export const getRecentAppointments = async () => {
  try {
    const response = await axios.get(
      `${api_URL}/dashboard/recent-appointments`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

