import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = ({ user, logout }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const menuItems = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 font-semibold"
            : "text-gray-300 hover:text-yellow-400"
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/all-games"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 font-semibold"
            : "text-gray-300 hover:text-yellow-400"
        }
      >
        All Games
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 font-semibold"
            : "text-gray-300 hover:text-yellow-400"
        }
      >
        About
      </NavLink>
      <NavLink
        to="/contact"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 font-semibold"
            : "text-gray-300 hover:text-yellow-400"
        }
      >
        Contact
      </NavLink>
      <NavLink
        to="/faq"
        className={({ isActive }) =>
          isActive
            ? "text-yellow-400 font-semibold"
            : "text-gray-300 hover:text-yellow-400"
        }
      >
        FAQ
      </NavLink>
    </>
  );

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold text-yellow-400 tracking-wide">
          🎮 GameHub
        </Link>

        {/* Menu for large screens */}
        <div className="hidden md:flex items-center space-x-6">{menuItems}</div>

        {/* User section */}
        <div className="flex items-center space-x-4 relative">
          {user ? (
            <div className="relative">
              {/* Profile Photo */}
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="focus:outline-none flex items-center gap-2"
              >
                <img
                  src={user.photoURL || "https://via.placeholder.com/40"}
                  alt="profile"
                  className="w-9 h-9 rounded-full border-2 border-yellow-400 hover:scale-110 transition-transform"
                />
                {/* User Name */}
                <span className="text-gray-200 font-semibold hidden md:inline">
                  {user.displayName || "User"}
                </span>
              </button>

              {/* Dropdown */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg border border-gray-700 z-50">
                  
                  <Link
                    to="/my-profile"
                    className="block px-4 py-2 text-gray-200 hover:bg-yellow-500 hover:text-black transition"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Account Information
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-gray-200 hover:bg-yellow-500 hover:text-black transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-1 rounded-lg transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="border border-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold px-4 py-1 rounded-lg transition"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden">
          <details className="dropdown">
            <summary className="cursor-pointer text-yellow-400 text-xl">☰</summary>
            <div className="absolute right-4 bg-gray-800 mt-2 p-4 rounded-lg shadow-lg flex flex-col space-y-3 w-40">
              {menuItems}
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
