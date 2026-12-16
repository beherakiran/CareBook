import { useState } from "react";
import AdminAuthContext from "./AdminAuthContext";
import { adminLogin } from "../services/adminApi";

function AdminAuthProvider({ children }) {
  const [adminToken, setAdminToken] = useState(
    () => localStorage.getItem("adminToken") || null,
  );

  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem("adminUser");
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });

  const logIn = async (adminData) => {
    const response = await adminLogin(adminData);

    if (response._status && response._token) {
      localStorage.setItem("adminToken", response._token);
      localStorage.setItem("adminUser", JSON.stringify(response._data));

      setAdminToken(response._token);
      setAdmin(response._data);
    }

    return response;
  };

  const logOut = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");

    setAdminToken(null);
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider value={{ admin,adminToken,logIn, logOut , isAdminAuthenticated: !!adminToken,}}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export default AdminAuthProvider;
