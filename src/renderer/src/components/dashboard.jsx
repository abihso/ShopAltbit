/* eslint-disable prettier/prettier */
import { CiSettings } from "react-icons/ci"; 
import { BiDownArrow } from "react-icons/bi";
import { IoIosNotificationsOutline } from "react-icons/io";
import { RiUserSettingsLine } from "react-icons/ri";
import { SiSalesforce } from "react-icons/si";
import { IoMdAnalytics } from "react-icons/io";
import { MdOutlineCategory } from "react-icons/md";
import { BiCartDownload } from "react-icons/bi";
import { FaCubes } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { assets } from "../assets/assets";
import { useState,useRef,useEffect } from "react";
import Home from "./home";
import Orders from "./orders";
import { useNavigate } from "react-router-dom";
import Category from "./category";
import Products from "./products";
import SalesReport from "./sales-report";
import Settings from "./settings";
import Users from "./users";
import { BiLogOut } from "react-icons/bi";
import { MdOutlinePassword } from "react-icons/md";
import { Alert } from "@mui/material";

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


  // Close menu if user clicks outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
    // console.log(pass)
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

  useEffect(() => {
    if (errorMessage) setTimeout(() => setErrorMessage(""), 2500);
  }, [errorMessage]);
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (menuRef.current && !menuRef.current.contains(event.target)) {
          setShowMenu(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

  //////////////////////
  //////////////////////
  const [page, setPage] = useState("dashboard");

  const displayPage = (p) => {
    if (p === "dashboard") return <Home />;
    if (p === "orders") return <Orders />
    if (p === "categories") return <Category />;
    if (p === "products") return <Products />;
    if (p === "sales") return <SalesReport />;
    if (p === "settings") return <Settings />;
    if (p === "users") return <Users />
  };

  return (
    <div className="flex">
      <div className="w-64 min-h-screen">
        <div className="flex justify-between items-center mt-5 pr-2">
          <div className="flex items-center">
            <img src={assets["logo"]} className="w-10" alt="Logo" />
            <p style={{ fontWeight: "bolder" }}>AltBit Softwares</p>
          </div>
          <GiHamburgerMenu />
        </div>

        <div className="ml-3">
          {/* Dashboard (active default) */}
          <div
            onClick={() => setPage("dashboard")}
            className={`flex gap-2 items-center w-3/4 py-1 rounded-[5px] mt-6 pl-2 cursor-pointer ${
              page === "dashboard"
                ? "bg-[#90E3FD]"
                : "hover:bg-[#90E3FD] transition-colors duration-200"
            }`}
          >
            <MdDashboard className="text-xl" />
            <span
              style={{ fontWeight: page === "dashboard" ? "bolder" : "normal" }}
              className={`text-[13px] ${
                page === "dashboard" ? "text-[#546FE7]" : ""
              }`}
            >
              Dashboard
            </span>
          </div>

          {/* Orders */}
          <div
            onClick={() => setPage("orders")}
            className={`flex gap-2 items-center w-3/4 py-1 rounded-[5px] mt-4 pl-2 cursor-pointer ${
              page === "orders"
                ? "bg-[#90E3FD] text-[#546FE7]"
                : "hover:bg-[#90E3FD] hover:text-[#546FE7]"
            } transition-colors duration-200`}
          >
            <FaCubes className="text-xl" />
            <span className="text-[13px] font-medium">Orders</span>
          </div>

          {/* Take Orders */}
          <div
            onClick={() => navigate("/orders")}
            className={`flex gap-2 pl-2 items-center w-3/4 py-1 rounded-[5px] mt-2 cursor-pointer ${
              page === "takeOrders"
                ? "bg-[#90E3FD] text-[#546FE7]"
                : "hover:bg-[#90E3FD] hover:text-[#546FE7]"
            } transition-colors duration-200`}
          >
            <BiCartDownload className="text-xl" />
            <span className="text-[13px] font-medium">Take Orders</span>
          </div>

          {/* Manage Categories */}
          <div
            onClick={() => setPage("categories")}
            className={`flex gap-2 pl-2 items-center w-3/4 py-1 rounded-[5px] mt-2 cursor-pointer ${
              page === "categories"
                ? "bg-[#90E3FD] text-[#546FE7]"
                : "hover:bg-[#90E3FD] hover:text-[#546FE7]"
            } transition-colors duration-200`}
          >
            <MdOutlineCategory className="text-xl" />
            <span className="text-[13px] font-medium">Manage Categories</span>
          </div>

          {/* Manage Product */}
          <div
            onClick={() => setPage("products")}
            className={`flex gap-2 pl-2 items-center w-3/4 py-1 rounded-[5px] mt-2 cursor-pointer ${
              page === "products"
                ? "bg-[#90E3FD] text-[#546FE7]"
                : "hover:bg-[#90E3FD] hover:text-[#546FE7]"
            } transition-colors duration-200`}
          >
            <IoMdAnalytics className="text-xl" />
            <span className="text-[13px] font-medium">Manage Product</span>
          </div>

          {/* Sales Report */}
          <div
            onClick={() => setPage("sales")}
            className={`flex gap-2 pl-2 items-center w-3/4 py-1 rounded-[5px] mt-2 cursor-pointer ${
              page === "sales"
                ? "bg-[#90E3FD] text-[#546FE7]"
                : "hover:bg-[#90E3FD] hover:text-[#546FE7]"
            } transition-colors duration-200`}
          >
            <SiSalesforce className="text-xl" />
            <span className="text-[13px] font-medium">Sales Report</span>
          </div>

          {/* Manage Users */}
          <div
            onClick={() => setPage("users")}
            className={`flex gap-2 pl-2 items-center w-3/4 py-1 rounded-[5px] mt-2 cursor-pointer ${
              page === "users"
                ? "bg-[#90E3FD] text-[#546FE7]"
                : "hover:bg-[#90E3FD] hover:text-[#546FE7]"
            } transition-colors duration-200`}
          >
            <RiUserSettingsLine className="text-xl" />
            <span className="text-[13px] font-medium">Manage Users</span>
          </div>
          <div
            onClick={() => setPage("settings")}
            className={`flex gap-2 pl-2 items-center w-3/4 py-1 rounded-[5px] mt-2 cursor-pointer ${
              page === "settings"
                ? "bg-[#90E3FD] text-[#546FE7]"
                : "hover:bg-[#90E3FD] hover:text-[#546FE7]"
            } transition-colors duration-200`}
          >
            <CiSettings className="text-xl" />
            <span className="text-[13px] font-medium">Settings</span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full min-h-screen">
        <div className="flex justify-between mt-5 items-center pl-5 pr-10 pb-3">
          <div>
            <input type="search" className="border rounded-2xl" id="" />
          </div>
          <div className="flex gap-3 text-[14px] items-center">
            <a className="cursor-pointer" onClick={() => setPage("dashboard")} style={{ fontWeight: "bolder" }}>
              Dashboard
            </a>
            <a className="cursor-pointer" onClick={() => setPage("orders")} style={{ fontWeight: "bolder" }}>
              Orders
            </a>
            <a className="cursor-pointer" onClick={() => setPage("categories")} style={{ fontWeight: "bolder" }}>
              Categories
            </a>
            <a className="cursor-pointer" onClick={() => setPage("products")} style={{ fontWeight: "bolder" }}>
              Product
            </a>
            
            <a className="cursor-pointer" onClick={() => setPage("settings")} style={{ fontWeight: "bolder" }}>
              Settings
            </a>
            <IoIosNotificationsOutline />
            <img src={assets["logo"]} className="w-10 rounded-full" alt="" />
            <BiDownArrow className="-ml-3" onClick={() => setShowMenu((prev) => !prev)} />
             {showMenu && (
                      <div className="absolute top-6 right-0 bg-[#123e59e8] text-white border cursor-pointer p-2 border-[#4c5a5749] rounded-2xl shadow-lg w-52  z-50">
                        <div
                          onClick={handleLogout}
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
            {/* PASSWORD MODAL */}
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
                            <label htmlFor="oldPass">Old Password</label>
                            <input
                              id="oldPass"
                              type="password"
                              value={pass.oldPass}
                              onChange={(e) => setPass({ ...pass, oldPass: e.target.value })}
                              className="border p-2 w-full rounded-md"
                            />
                          </div>
            
                          <div className="mt-4">
                            <label htmlFor="newPass">New Password</label>
                            <input
                              id="newPass"
                              type="password"
                              value={pass.newPass}
                              onChange={(e) => setPass({ ...pass, newPass: e.target.value })}
                              className="border p-2 w-full rounded-md"
                            />
                          </div>
            
                          <div className="mt-4">
                            <label htmlFor="confirmPass">Confirm Password</label>
                            <input
                              id="confirmPass"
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
        </div>
        {displayPage(page)}
      </div>
    </div>
  );
};

export default Dashboard;
