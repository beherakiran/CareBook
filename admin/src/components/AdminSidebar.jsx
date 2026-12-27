import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Stethoscope,
  CalendarDays,
  ClipboardList,
  HeartHandshake,
  X,
} from "lucide-react";

function AdminSidebar({ isOpen, onClose }) {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Services",
      path: "/services",
      icon: HeartHandshake,
    },
    {
      name: "Time Slots",
      path: "/slots",
      icon: CalendarDays,
    },
    {
      name: "Appointments",
      path: "/appointments",
      icon: ClipboardList,
    },
  ];

  return (
    <>
    {isOpen && (
      <div
        onClick={onClose}
        className="fixed inset-0 z-30 bg-black/40 lg:hidden"
      />
    )}

    <aside
      className={`w-64 min-h-screen bg-white border-r border-slate-200 p-5 lg:static lg:block ${
        isOpen ? "fixed inset-y-0 left-0 z-40" : "hidden"
      }`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="absolute right-4 top-5 rounded-lg p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
      >
        <X size={20} />
      </button>

      <h2 className="text-2xl font-bold text-teal-700 mb-8 flex items-center gap-2">
       <Stethoscope size={24} strokeWidth={2.2} />
        CareBook
       </h2>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-teal-50 text-teal-700"
                    : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
    </>
  );
}

export default AdminSidebar;
