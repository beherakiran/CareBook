import { Navigate, Outlet } from "react-router-dom";
import useAdminAuth from "../context/useAdminAuth";

function AdminProtectedRoute() {
const {isAdminAuthenticated} = useAdminAuth();
  return isAdminAuthenticated ? (
   <Outlet/>
  ):(
    <Navigate to="/login" replace />
  )
}

export default AdminProtectedRoute