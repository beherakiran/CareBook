import axios from "axios";
const api_URL = import.meta.env.VITE_api_URL;

const getToken = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
  },
});

export const createService = async (serviceData) => {
  try {
    const response = await axios.post(
      `${api_URL}/service/create`,
      serviceData,
      getToken(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getServices = async (filterData = {}) => {
  try {
    const response = await axios.post(
      `${api_URL}/service/view`,
      filterData,
      getToken(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getServiceDetails = async (id) => {
  try {
    const response = await axios.post(
      `${api_URL}/service/details/${id}`,
      {},
      getToken(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const updateService = async (id, serviceData) => {
  try {
    const response = await axios.put(
      `${api_URL}/service/update/${id}`,
      serviceData,
      getToken(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const deleteService = async (id) => {
  try {
    const response = await axios.delete(
      `${api_URL}/service/delete/${id}`,
      getToken(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const changeServiceStatus = async (id) => {
  try {
    const response = await axios.put(
      `${api_URL}/service/changestatus/${id}`,
      {},
      getToken(),
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
