import axios from "axios";
const api_URL = import.meta.env.VITE_api_URL;

const getToken = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
  },
});

export const getSlots = async (page = 1, limit = 10) => {
  try {
    const response = await axios.get(
      `${api_URL}/slot/view?page=${page}&limit=${limit}`,
      getToken()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const createSlot = async (slotData) => {

  try {
    const response = await axios.post(
      `${api_URL}/slot/create`,
      slotData,
      getToken()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getSlotDetails = async (id) => {
  try {
    const response = await axios.get(
      `${api_URL}/slot/details/${id}`,
      getToken()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const updateSlot = async (id, slotData) => {
  try {
    const response = await axios.put(
      `${api_URL}/slot/update/${id}`,
      slotData,
      getToken()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const deleteSlot = async (id) => {
  try {
    const response = await axios.delete(
      `${api_URL}/slot/delete/${id}`,
      getToken()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
