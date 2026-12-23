import { useContext } from "react";
import AdminAuthContext from "./AdminAuthContext";

const useAdminAuth = () => {
  return useContext(AdminAuthContext);
};

export default useAdminAuth;