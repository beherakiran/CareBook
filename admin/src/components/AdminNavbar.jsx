import { LogOut, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useAdminAuth from "../context/useAdminAuth";

function AdminNavbar() {
  const { admin, logOut } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logOut();
    navigate("/login");
  };
  return (
    <header className="flex items-center justify-between bg-white border-b border-slate-200 px-6 py-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-800">Admin Panel</h1>
        <p className="text-sm text-slate-500">
          Manage your healthcare appointments
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <UserCircle size={32} className="text-teal-700" />

          <div>
            <p className="text-sm font-semibold text-slate-800">
              {admin?.name || "Admin"}
            </p>
            <p className="text-xs text-slate-500">{admin?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
}

export default AdminNavbar;
