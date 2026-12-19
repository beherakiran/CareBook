import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Stethoscope,
  CalendarDays,
  ClipboardList,
  Users,
  Settings,
} from "lucide-react";

function AdminSidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Services",
      path: "/services",
      icon: Stethoscope,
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
    {
      name: "Patients",
      path: "/patients",
      icon: Users,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-200 p-5">
      <h2 className="text-2xl font-bold text-teal-700 mb-8">CareBook</h2>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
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
  );
}

export default AdminSidebar;
