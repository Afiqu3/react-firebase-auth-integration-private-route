import React, { useContext, useState } from "react";
import Links from "./Links";
import { IoIosMenu } from "react-icons/io";
import { TbXboxXFilled } from "react-icons/tb";
import { Link, Navigate, useNavigate } from "react-router";
import "./links.css";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";
import PrivateLinks from "./PrivateLinks";

const navigationData = [
  {
    name: "Home",
    path: "/",
    id: 1,
  },
  {
    name: "Login",
    path: "/login",
    id: 2,
  },
  {
    name: "Register",
    path: "/register",
    id: 3,
  },
  {
    name: "Dashboard",
    path: "/dashboard",
    id: 4,
  },
];

const privateNavigationData = [
  {
    name: "Orders",
    path: "/orders",
    id: 5,
  },
  {
    name: "Profile",
    path: "/profile",
    id: 6,
  },
];

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignOutUser = () => {
    signOutUser()
      .then(() => {
        navigate("/login");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  const links = navigationData.map((nav) => (
    <Links key={nav.id} nav={nav}></Links>
  ));

  const privateLinks = privateNavigationData.map((pNav) => (
    <PrivateLinks key={pNav.id} pNav={pNav}></PrivateLinks>
  ));
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="md:shadow-sm">
      <nav
        className={`flex justify-between items-center pt-7 max-w-6xl lg:mx-auto mx-5 md:py-7 ${
          !isOpen ? "pb-7" : ""
        }`}
      >
        <div className="flex items-center gap-x-3">
          {isOpen ? (
            <TbXboxXFilled
              className="text-3xl md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            ></TbXboxXFilled>
          ) : (
            <IoIosMenu
              className="text-3xl md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            ></IoIosMenu>
          )}
          <h3 className="text-xl font-bold">
            <Link
              to={`/`}
              className="flex items-center gap-x-1 bg-gradient-to-r from-[#632ee3] to-[#9f62f2] bg-clip-text text-transparent"
            >
              My Nav
            </Link>
          </h3>
        </div>

        <ul className="md:flex hidden gap-x-8 font-medium">
          {links} {user && privateLinks}
        </ul>

        <div className="md:block hidden">
          {user ? (
            <Link
              // to={`${user ? "" : "/login"}`}
              onClick={handleSignOutUser}
              className="btn bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-white rounded px-4 py-3 hover:-translate-y-0.5"
            >
              Sign Out
            </Link>
          ) : (
            <Link
              to={"/login"}
              className="btn bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-white rounded px-4 py-3 hover:-translate-y-0.5"
            >
              Login
            </Link>
          )}
        </div>
      </nav>
      {isOpen && (
        <div className="md:hidden mt-2 mb-5 ml-10 space-y-3 max-w-45 relative h-35">
          <ul className={`space-y-3 animation`}>
            {links} {user && privateLinks}
          </ul>
          <div>
            {user ? (
              <Link
                // to={`${user ? "" : "/login"}`}
                onClick={handleSignOutUser}
                className="btn bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-white rounded px-4 py-3 hover:-translate-y-0.5"
              >
                Sign Out
              </Link>
            ) : (
              <Link
                to={"/login"}
                className="btn bg-gradient-to-r from-[#632ee3] to-[#9f62f2] text-white rounded px-4 py-3 hover:-translate-y-0.5"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
