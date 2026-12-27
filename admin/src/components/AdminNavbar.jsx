import { LogOut, Menu, UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useAdminAuth from "../context/useAdminAuth";

function AdminNavbar({ onMenuClick }) {
  const { admin, logOut } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logOut();
    navigate("/login");
  };
  return (
    <header className="flex items-center justify-between bg-white border-b border-slate-200 px-4 py-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-xl font-semibold text-slate-800">Admin Panel</h1>
          <p className="hidden text-sm text-slate-500 sm:block">
            Manage your healthcare appointments
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 sm:flex">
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
