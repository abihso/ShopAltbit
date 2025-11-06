/* eslint-disable prettier/prettier */
import { BiDownArrow } from "react-icons/bi"; 
import { BiRightArrow } from "react-icons/bi"; 
import { MdOutlinePassword } from "react-icons/md";
import { BiLogOut } from "react-icons/bi";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Alert } from "@mui/material";

const NavBar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [updatePassword, setUpdatePassword] = useState(false);
  const menuRef = useRef(null);

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState(false);
  const [data, setData] = useState({
    id: "",
    name: "",
    contact: "",
    email: "",
    img: null,
    information: "",
  });

  const [pass, setPass] = useState({
    oldPass: "",
    newPass: "",
    confirmPass: "",
    username: window.localStorage.getItem("username"),
  });

  // Fetch app settings
  useEffect(() => {
    async function fetchSettings() {
      const response = await window.electronAPI.getSettings.getSettings();
      setData(response);
    }
    fetchSettings();
  }, []);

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

  return (
    <nav className="h-20 flex justify-between px-10 items-center relative">
      <div>{data.name}</div>
      {/* USER MENU */}
      <div className="relative" ref={menuRef}>
        <div
          className="flex items-center text-[12px] gap-2 cursor-pointer select-none"
          onClick={() => setShowMenu((prev) => !prev)}
        >
          {window.localStorage.getItem("username")} { showMenu ?<BiDownArrow /> : <BiRightArrow />}
        </div>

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
      </div>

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
    </nav>
  );
};

export default NavBar;
