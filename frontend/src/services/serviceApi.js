import axios from "axios";

const api_URL = import.meta.env.VITE_api_URL;

export const getALLServices = async (token) => {
  try {
    const response = await axios.post(
      `${api_URL}/api/website/user/service/view`,
      {},
      { headers: { Authorization: `Bearer ${token}` } },
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
