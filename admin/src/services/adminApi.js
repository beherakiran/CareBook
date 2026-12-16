import axios from "axios";

const api_URL = import.meta.env.VITE_api_URL;

export const adminLogin = async (loginData)=>{
    try {
     const response = await axios.post(
        `${api_URL}/admin/login`,loginData
     )
     return response.data;
    } catch (error) {
        throw error.response?.data ||error;
    }
}