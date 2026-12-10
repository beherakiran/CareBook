import axios from "axios";

const api_URL = import.meta.env.VITE_api_URL;

export const loginUser = async (loginData) => {
  try {
    const response = await axios.post(
      `${api_URL}/api/website/user/login`,
      loginData
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const registerUser = async (registerData) => {
  try{
      const response = await axios.post(
        `${api_URL}/api/website/user/register`,
        registerData
      );
      return response.data;
  }catch(error){
    throw error.response?.data || error;
  }
}
