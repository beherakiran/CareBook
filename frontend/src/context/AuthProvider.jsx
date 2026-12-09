import { useState } from "react";
import { AuthContext } from "./AuthContext.jsx";
import { loginUser } from "@/services/authApi.js";

function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem("token") || null,
  );

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const logIn = async (loginData) => {
    const response = await loginUser(loginData);
    if (response._status) {
      localStorage.setItem("token", response._token);
      localStorage.setItem("user", JSON.stringify(response._data));

      setToken(response._token);
      setUser(response._data);
    }
    return response;
  };
  
  const logOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={{ token, user, logIn, logOut, isAuthenticated: !!token }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
