import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import useAuth from "@/context/useAuth";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {isAuthenticated,logOut} = useAuth();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
       ...(isAuthenticated
      ? [
          { name: "Book Appointment", path: "/book-appointment" },
          { name: "My Appointments", path: "/my-appointments" },
        ]
      : []),
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

   const handleLogout = () => {
    logOut();
    closeMenu();
  };
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#007C86] text-white">
            <Stethoscope size={23} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-gray-800">
            Care<span className="text-[#007C86]">Book</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `border-b-2 py-1 text-sm font-medium transition-colors hover:text-[#007C86] ${
                  isActive
                    ? "border-[#007C86] text-[#007C86]"
                    : "border-transparent text-slate-600"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
           {isAuthenticated ? (
            <Button
              onClick={handleLogout}
              className="bg-[#007C86] hover:bg-[#00656D]"
            >
              Logout
            </Button>
           ) : (<>
          <Link
            to="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-[#007C86] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#00656D] hover:shadow-md"
          >
            Get Started
          </Link>
          </>
           )}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-gray-700 hover:bg-gray-100 lg:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </Button>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-gray-100 bg-white px-5 py-5 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `text-sm font-medium ${
                    isActive ? "text-[#007C86]" : "text-gray-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="flex flex-col gap-3 border-t border-gray-100 pt-4">
               {isAuthenticated ? (
                <Button onClick={handleLogout} className="bg-[#007C86]">
                  Logout
                </Button>
              ) : (
                <>
              <Link
                to="/login"
                onClick={closeMenu}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-center text-sm font-semibold text-gray-700"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={closeMenu}
                className="rounded-lg bg-[#007C86] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Get Started
              </Link>
              </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
