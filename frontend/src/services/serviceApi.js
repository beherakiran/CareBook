import axios from "axios";

const api_URL = import.meta.env.VITE_api_URL;

export const getAllServices = async () => {
  try {
    const response = await axios.post(
      `${api_URL}/api/website/user/service/view`,
      {},
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getServiceDetails = async (id) =>{
  try{
    const response = await axios.post(
      `${api_URL}/api/website/user/service/details/${id}`,
      {},
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}