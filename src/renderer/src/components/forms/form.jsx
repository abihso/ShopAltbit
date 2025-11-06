/* eslint-disable prettier/prettier */
import { useState } from "react"
const FormUser = () => {
  const [userData, setUserData] = useState({
      name: "",
      username: "",
      password: "",
      type: ""
  })
  const handleAddUser = async (e) => {
    e.preventDefault();    
    const response = await window.electronAPI.registeruser.register(userData)
    setUserData({
      name: "",
      username: "",
      password: "",
      type: ""
    })
    if(response.success) return alert("User has been saved")
    return alert("User not saved")
 }
  return (
    <div className="flex items-center justify-center h-full">
     <form onSubmit={handleAddUser}>
            <div className="mt-5">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name *</label>
              <input 
                type="text" 
                name="name" 
                value={userData.name}
                onChange={e => setUserData({...userData,name:e.target.value})}
                id="name" 
                className="mt-1 border border-[#7f7f7f70] p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent" 
                autoComplete="off"
                placeholder="Enter full name"
                autoFocus
              />
            </div>          
            <div className="mt-5">
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username *</label>
              <input 
                type="text"  
                name="username" 
                value={userData.username}
                onChange={e => setUserData({...userData,username:e.target.value})}
                id="username" 
                className="mt-1 border border-[#7f7f7f70] p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent" 
                autoComplete="off"
                placeholder="Enter username"
              />
            </div>          
            <div className="mt-5">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password *</label>
              <input 
                type="password" 
                name="password" 
                value={userData.password}
                onChange={e => setUserData({...userData,password:e.target.value})}
                id="password"  
                className="mt-1 border border-[#7f7f7f70] p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent" 
                autoComplete="new-password"
                placeholder="Enter password"
              />
            </div>          
            <div className="mt-5">
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">User Type *</label>
              <select
                name="category"
                id="category"
                value={userData.type}
                onChange={e => setUserData({...userData,type:e.target.value})}
                className="mt-1 border border-[#7f7f7f70] p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent"
              >
                <option value="">Select User Type</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>
            <div className="flex justify-end pr-5 border-t py-4 gap-3 border-[#7f7f7f70] mt-6">
              <button 
                type="submit" 
                className="p-3 bg-[#28A745] w-20 rounded-md text-white hover:bg-[#218838] transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                 Save
              </button>
              <button 
                type="button" 
                className="p-3 bg-[#6C757D] w-20 rounded-md text-white hover:bg-[#5a6268] transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed" 
               
              >
                Close
              </button>
            </div>
          </form>
    </div>
  )
}

export default FormUser