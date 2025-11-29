import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import profileIcon from "../../assets/profile icon.png";
import { toast } from "react-toastify";
const Navbar = () => {
  const { user, logOut, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogOut = () => {
    logOut()
      .then(() => {
        toast.success("Log out successful");
        setUser(null);
        navigate("/login");
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  const linksCssClass = "px-3 py-2 rounded hover:text-[#7100d6] cursor-pointer";
  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${linksCssClass} ${
              isActive ? "font-bold text-[#7100d6]" : "hover:text-[#7100d6]"
            }`
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <a href="#skills" className={linksCssClass}>
          Skills
        </a>
      </li>
      <li>
        <a href="#contact" className={linksCssClass}>
          Contact
        </a>
      </li>

      <li>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `${linksCssClass} ${
              isActive ? "font-bold text-[#7100d6]" : "hover:text-[#7100d6]"
            }`
          }
        >
          My Profile
        </NavLink>
      </li>
    </>
  );

  return (
    <nav className="bg-white shadow">
      <div className="navbar md:w-9/12 mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className=" md:text-2xl text-lg font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-colors duration-300"
            >
              knowlix
            </Link>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="flex items-center gap-4 px-1">{links}</ul>
        </div>
        <div className="navbar-end gap-3">
          {user ? (
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `${
                  isActive ? "font-semibold text-[#7100d6]" : "hover:underline"
                } relative inline-block group `
              }
            >
              <img
                className="h-12 w-12 object-cover rounded-full cursor-pointer"
                src={user?.photoURL || profileIcon}
                alt="profile pic"
              />

              <span
                className="absolute left-1/2 transform -translate-x-1/2 mt-2 
                       bg-gray-800 text-white text-xs rounded px-2 py-1 
                       opacity-0 transition-opacity duration-300 
                       pointer-events-none
                       group-hover:opacity-100
                       whitespace-nowrap"
              >
                {user?.displayName || "My Profile"}
              </span>
            </NavLink>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `${
                  isActive ? "font-semibold text-[#7100d6]" : "hover:underline"
                }`
              }
            >
              Login
            </NavLink>
          )}

          {user ? (
            <NavLink
              onClick={handleLogOut}
              className={({ isActive }) =>
                `bg-linear-to-r from-blue-600 to-purple-600  hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl btn btn-outline btn-primary md:px-8 rounded-full px-6 text-sm md:text-[16px] ${
                  isActive
                    ? "font-semibold bg-linear-to-r from-blue-600 to-purple-600 text-white"
                    : "text-black"
                }`
              }
            >
              Log Out
            </NavLink>
          ) : (
            <NavLink
              to="/sign-up"
              className={({ isActive }) =>
                `bg-linear-to-r  from-blue-600 to-purple-600  hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl btn btn-outline btn-primary md:px-8 px-6 text-sm md:text-[16px] rounded-full text-white ${
                  isActive
                    ? "font-semibold bg-linear-to-r from-blue-600 to-purple-600 text-white"
                    : "text-black"
                }`
              }
            >
              Sign Up
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
