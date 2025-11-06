/* eslint-disable prettier/prettier */
import { CiSettings } from "react-icons/ci"; 
import { BiDownArrow, BiLogOut } from "react-icons/bi";
import { IoIosNotificationsOutline } from "react-icons/io";
import { RiUserSettingsLine } from "react-icons/ri";
import { SiSalesforce } from "react-icons/si";
import { IoMdAnalytics } from "react-icons/io";
import { MdOutlineCategory, MdOutlinePassword, MdDashboard } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaCubes } from "react-icons/fa";
import { assets } from "../assets/assets";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Alert } from "@mui/material";

// pages
import Home from "./home";
import Orders from "./orders";
import Category from "./category";
import Products from "./products";
import SalesReport from "./sales-report";
import Settings from "./settings";
import Users from "./users";

const Dashboard = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [updatePassword, setUpdatePassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState(false);
  const menuRef = useRef(null);

  const [pass, setPass] = useState({
    oldPass: "",
    newPass: "",
    confirmPass: "",
    username: window.localStorage.getItem("username"),
  });

  const [page, setPage] = useState("dashboard");

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Auto-clear error messages
  useEffect(() => {
    if (errorMessage) setTimeout(() => setErrorMessage(""), 2500);
  }, [errorMessage]);

  const handleLogout = () => {
    window.localStorage.clear();
    navigate("/");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (pass.newPass !== pass.confirmPass) {
      setErrorMessage("New password does not match Confirm password");
      return;
    }

    try {
      const response = await window.electronAPI.changePassword.changePassword(pass);
      if (response.success) {
        setSuccessMessage(true);
        setTimeout(() => {
          setSuccessMessage(false);
          setUpdatePassword(false);
        }, 2000);
      } else {
        setErrorMessage("Wrong old password");
      }
    } catch (error) {
      console.error(error);
      setErrorMessage("An error occurred. Try again.");
    }
  };

  const displayPage = (p) => {
    switch (p) {
      case "dashboard": return <Home />;
      case "orders": return <Orders />;
      case "categories": return <Category />;
      case "products": return <Products />;
      case "sales": return <SalesReport />;
      case "settings": return <Settings />;
      case "users": return <Users />;
      default: return <Home />;
    }
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-64 min-h-screen">
        <div className="flex justify-between items-center mt-5 pr-2">
          <div className="flex items-center">
            <img src={assets["logo"]} className="w-10" alt="Logo" />
            <p className="font-bold">AltBit Softwares</p>
          </div>
          <GiHamburgerMenu />
        </div>

        <div className="ml-3">
          {[
            { key: "dashboard", label: "Dashboard", icon: <MdDashboard /> },
            { key: "orders", label: "Orders", icon: <FaCubes /> },
            { key: "categories", label: "Manage Categories", icon: <MdOutlineCategory /> },
            { key: "products", label: "Manage Product", icon: <IoMdAnalytics /> },
            { key: "sales", label: "Sales Report", icon: <SiSalesforce /> },
            { key: "users", label: "Manage Users", icon: <RiUserSettingsLine /> },
            { key: "settings", label: "Settings", icon: <CiSettings /> },
          ].map((item) => (
            <div
              key={item.key}
              onClick={() => setPage(item.key)}
              className={`flex gap-2 items-center w-3/4 py-1 rounded-md mt-3 pl-2 cursor-pointer ${
                page === item.key
                  ? "bg-[#90E3FD] text-[#546FE7]"
                  : "hover:bg-[#90E3FD] hover:text-[#546FE7]"
              } transition-colors duration-200`}
            >
              {item.icon}
              <span
                style={{ fontWeight: page === item.key ? "bolder" : "normal" }}
                className="text-[13px]"
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full min-h-screen">
        {/* Top Bar */}
        <div className="flex justify-between mt-5 items-center pl-5 pr-10 pb-3">
          <input type="search" className="border rounded-2xl px-2 py-1" placeholder="Search..." />

          <div className="flex gap-3 text-[14px] items-center relative">
            <IoIosNotificationsOutline className="cursor-pointer" />
            <img src={assets["logo"]} className="w-10 rounded-full" alt="user" />
            <BiDownArrow
              className="-ml-3 cursor-pointer"
              onClick={() => setShowMenu((prev) => !prev)}
            />

            {/* ✅ Dropdown */}
            {showMenu && (
              <div
                ref={menuRef}
                className="absolute top-8 right-0 bg-[#123e59e8] text-white border cursor-pointer p-2 border-[#4c5a5749] rounded-2xl shadow-lg w-52 z-50"
              >
                <div
                  onClick={() => {
                    setShowMenu(false);
                    handleLogout();
                  }}
                  className="flex items-center gap-2 py-1 hover:bg-[#184b63] rounded-md px-2"
                >
                  <BiLogOut /> Logout
                </div>
                <div
                  onClick={() => {
                    setShowMenu(false);
                    setUpdatePassword(true);
                  }}
                  className="flex items-center mt-2 gap-2 py-1 hover:bg-[#184b63] rounded-md px-2"
                >
                  <MdOutlinePassword /> Change Password
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        {displayPage(page)}
      </div>

      {/* ✅ Password Modal */}
      {updatePassword && (
        <div
          className="fixed inset-0 bg-[#7e8b9cda] flex justify-center items-center z-50"
          onClick={(e) => e.target === e.currentTarget && setUpdatePassword(false)}
        >
          <div className="bg-white p-6 rounded-xl shadow-lg w-80">
            <form onSubmit={handleSubmit}>
              {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
              {successMessage && <Alert severity="success">Password updated successfully</Alert>}

              <div className="mt-4">
                <label>Old Password</label>
                <input
                  type="password"
                  value={pass.oldPass}
                  onChange={(e) => setPass({ ...pass, oldPass: e.target.value })}
                  className="border p-2 w-full rounded-md"
                />
              </div>

              <div className="mt-4">
                <label>New Password</label>
                <input
                  type="password"
                  value={pass.newPass}
                  onChange={(e) => setPass({ ...pass, newPass: e.target.value })}
                  className="border p-2 w-full rounded-md"
                />
              </div>

              <div className="mt-4">
                <label>Confirm Password</label>
                <input
                  type="password"
                  value={pass.confirmPass}
                  onChange={(e) => setPass({ ...pass, confirmPass: e.target.value })}
                  className="border p-2 w-full rounded-md"
                />
              </div>

              <div className="mt-6 flex justify-between">
                <button className="p-2 bg-[#28A745] w-32 rounded-md text-white">Update</button>
                <button
                  type="button"
                  onClick={() => setUpdatePassword(false)}
                  className="p-2 bg-[#f01c1c] w-32 rounded-md text-white"
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
