/* eslint-disable prettier/prettier */
import { AiFillEyeInvisible } from "react-icons/ai"; 
import { AiFillEye } from "react-icons/ai"; 
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert } from "@mui/material";
import { assets } from "./assets/assets";

const Login = () => {
  const navigate = useNavigate();
  const [pass,setPass] = useState("text");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    username: "",
    password: "",
  });
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate inputs
    if (!data.username || !data.password) {
      setErrorMessage("Please enter both username and password.");
      setTimeout(() => setErrorMessage(""), 2000);
      return;
    }

    try {
      setLoading(true);
      const response = await window.electronAPI.verify.verify(data);
      const settings = await window.electronAPI.getSettings.getSettings();

      if (response.success) {
        // Save user data to local storage
        window.localStorage.setItem("username", response.username);
        window.localStorage.setItem("name", response.name);
        window.localStorage.setItem("type", response.type);
        window.localStorage.setItem("contact", settings.contact);

        navigate("/dashboard");
      } else {
        setErrorMessage(response.message || "Invalid username or password.");
        setTimeout(() => setErrorMessage(""), 2000);
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage("An error occurred. Please try again.");
      setTimeout(() => setErrorMessage(""), 2000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen h-screen bg-[#F7FCFF]">
     <div className="fixed top-32 left-64 right-64 " >
      <div className=" bg-white border-2 pb-20 rounded-2xl border-[#CFF0FF] flex justify-center ">
      <div className="w-[340px] " >
        <div className="flex justify-center items-center mt-10" >
          <img src={assets["logo"]} className="w-10" alt="Logo" />
          <p  style={{ fontWeight: "bolder" }} className="" >AltBit Softwares</p>
        </div>
        <p style={{ fontWeight: "bold" , fontSize:"30px" }} className="mt-5 text-[#304E42]" >Business Sales System</p>
        <p style={{ fontWeight: "bold" }} className="mt-3" >Welcome Back,Please Sign-in to coninue</p>
        <form onSubmit={handleSubmit}>
            {errorMessage && (
            <Alert severity="error" className="mb-4">
              {errorMessage}
            </Alert>
          )}
          <div className="mt-7">
            <input type="text" id="username"
              autoComplete="off"
              value={data.username}
              onChange={(e) => setData({ ...data, username: e.target.value })} className="border-b w-full text-[13px] p-2" placeholder="username" />
          </div>
          <div className="flex justify-between items-center mt-7">
            <input type={pass}  id="password"
              autoComplete="off"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })} className="border-b w-full text-[13px] p-2 " placeholder="password" />
                {
                  pass == "text" ? <AiFillEyeInvisible className="-ml-12" onClick={() => setPass("password")} /> : <AiFillEye className="-ml-12"   onClick={() => setPass("text")} />
              }
                
            </div>
            <div className="flex justify-center mb-5" >
                <button  type="submit"
              disabled={loading} className={`w-3/4 mt-7 rounded-[7px] text-white transition-colors duration-200 ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#1E8CB9] hover:bg-green-600"
              }`} >{loading ? "Logging in..." : "Login"}</button>
            </div>
        </form>
        <a href="" className="text-[10px] " >forgot password</a>
      </div>
     </div>
     <div className="flex justify-between mt-10 items-center text-[10px] text-[#304E42] " >
      <p className="" >
        copyright &copy;2025 AltBit Softwares. All rights reserved
      </p>
      <p  >
        Business Sales Manager (BSM)Version 1.0
      </p>
      
     </div>
     </div>
    
    </div>
  );
};

export default Login;
