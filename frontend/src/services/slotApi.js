import axios from "axios";
const api_URL = import.meta.env.VITE_api_URL;

export const getAllSlots = async () => {
  try {
    const response = await axios.get(`${api_URL}/api/website/user/slot/view`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getSlotDetails = async (id) => {
  try {
    const response = await axios.get(
      `${api_URL}/api/website/user/slot/details/${id}`,
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
