/* eslint-disable prettier/prettier */
import { MdDeleteForever } from "react-icons/md"; 
/* eslint-disable react/prop-types */
import { BiEdit } from "react-icons/bi"; 
import { HiPlusSm } from "react-icons/hi"; 
import { useEffect, useState, useRef } from "react";
import { Alert } from "@mui/material";


const Users = () => {
  const [preView, setPreview] = useState(false)
  const [update,setUpdate] = useState(false)
  const [users, setUsers] = useState([])
  const [deleteRecord, setDeleteRecord] = useState(1)
  const [errorMessage,setErrorMessage] = useState(false)
  const [successMessage,setSuccessMessage] = useState(false)
  const [userData, setUserData] = useState({
    id:"",
    name: "",
    username: "",
    password: "",
    type: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Use refs for form elements to ensure we can always access them
  const formRef = useRef(null)
  const nameInputRef = useRef(null)
  const usernameInputRef = useRef(null)
  const passwordInputRef = useRef(null)
  const typeSelectRef = useRef(null)

  // Completely reset form state
  const resetForm = () => {
    setUserData({
      id:"",
      name: "",
      username: "",
      password: "",
      type: ""
    })
    setIsSubmitting(false)
  }

  const getUserData = async (id) => {
    const response = await window.electronAPI.getUser.getUser(id)
    setUserData(response)
    setUpdate(true)
  } 
  // Force focus to first input when modal opens
  useEffect(() => {
    if (preView && nameInputRef.current) {
      // Small delay to ensure modal is fully rendered
      setTimeout(() => {
        nameInputRef.current?.focus()
      }, 100)
    }
  }, [preView])

  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isSubmitting) return;

    if (userData.name.length < 1 || userData.username.length < 1 || userData.password.length < 1 || userData.type.length < 1) {
      // return alert("Provide the needed information")
    }
    
    setIsSubmitting(true)
    
    try {
      let response;
      // Try different API access patterns
      if (window.electronAPI?.registeruser?.register) {
        response = await window.electronAPI.registeruser.register(userData)
      } else if (window.registeruser?.register) {
        response = await window.registeruser.register(userData)
      } else {
        console.error("No API found. Available APIs:", Object.keys(window))
        throw new Error("Application APIs not available")
      }
      
      console.log("Form submission response:", response)
      
      if (response.success) {
         setSuccessMessage(true)
        resetForm()
        // setPreview(false)
        fetchUsers()
      } else {
        // alert("Failed to save user: " + (response.error || "Unknown error"))
        setErrorMessage(true)
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      // alert("Error saving user: " + error.message)
    } finally {
      setIsSubmitting(false)
      setTimeout(() => {
          setErrorMessage(false)
          setSuccessMessage(false)
      }, 3000);
     
    }
  }
  const updateRecord = async (e) => {
    e.preventDefault()
    const response = await window.electronAPI.updateuser.updateuser(userData)
    if (response.changes) {
      setSuccessMessage(true)
      setTimeout(() => {
        setSuccessMessage(false)
        setDeleteRecord(pre => !pre)
      }, 2000)
    } else {
      setErrorMessage(true)
      setTimeout(() => setErrorMessage(false),2000)
    }
    
  }
  const handleCloseModal = () => {
    resetForm()
    setPreview(false)
  }
  const handleCloseEditModal = () => {
    resetForm()
    setUpdate(false)
  }

  const handleNewUserClick = () => {
    resetForm()
    setPreview(true)
  }

  const handleInputChange = (field, value) => {
    setUserData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const fetchUsers = async () => {
    try {
      let usersData;
      if (window.electronAPI?.getAllUsers?.getUsers) {
        usersData = await window.electronAPI.getAllUsers.getUsers()
      } else if (window.getAllUsers?.getUsers) {
        usersData = await window.getAllUsers.getUsers()
      } else {
        usersData = []
      }
      setUsers(usersData || [])
    } catch (error) {
      console.error("Error fetching users:", error)
      setUsers([])
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [deleteRecord])
  const handleDeleteUser = async(id) => {
    const response  = await window.electronAPI.deleteUser.deleteUser(id)
    if(response) setDeleteRecord(pre => !pre)
  }

  return (
    <div className="pt-5">
      {
        update && <EditModal
          userData={userData}
          errorMessage={errorMessage}
          successMessage={successMessage}
          isSubmitting={isSubmitting}
          onInputChange={handleInputChange}
          updateRecord={updateRecord}
          onClose={handleCloseEditModal}
          refs={{
            formRef,
            nameInputRef,
            usernameInputRef,
            passwordInputRef,
            typeSelectRef
          }}
      />
      }
      {preView && (
        <Modal 
          userData={userData}
          errorMessage={errorMessage}
          successMessage={successMessage}
          isSubmitting={isSubmitting}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onClose={handleCloseModal}
          refs={{
            formRef,
            nameInputRef,
            usernameInputRef,
            passwordInputRef,
            typeSelectRef
          }}
        />
      )}
      
      {/* Main Content */}
      <div className="border border-[#989fa842] rounded-lg overflow-hidden bg-white">
        <div className="flex py-3 px-9 bg-[#F7F7F7] justify-between items-center border-b border-[#989fa842]">
          <p className="font-bold text-lg text-gray-800">List of Users</p>
          <button 
            onClick={handleNewUserClick} 
            className="flex justify-center items-center gap-1 rounded-md text-white py-2 px-4 bg-[#123E59] hover:bg-[#0f2d44] transition-colors duration-200 font-medium"
          >
            <HiPlusSm className="text-xl" /> 
            <span>New User</span>
          </button>
        </div>
        
        <div className="border-b border-[#989fa842] py-3 px-5 bg-white">
          {/* <div className="flex justify-between items-center mt-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Show</span>
              <select name="entries" id="ent" className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-[#123E59]">
                <option value="5">5</option> 
                <option value="10">10</option> 
                <option value="15">15</option> 
                <option value="20">20</option> 
              </select>
              <span className="text-sm text-gray-600">entries</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Search</span>
              <input 
                type="search" 
                name="record" 
                className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-[#123E59]" 
                placeholder="Search users..."
              />
            </div>
          </div> */}
        </div>
        
        <div className="grid grid-cols-12 py-3 px-5 bg-gray-50 font-semibold text-gray-700 border-b border-[#989fa842]">
          <div className="col-span-1">#</div>
          <div className="col-span-3">Name</div>
          <div className="col-span-3">Username</div>
          <div className="col-span-2">Type</div>
          <div className="col-span-3">Action</div>
        </div>
        
        <div className="overflow-y-scroll max-h-72">
          {users.length > 0 ? (
            users.map((data, index) => {
              return (
                <div key={data.id || index} className="grid grid-cols-12 border-b border-[#989fa842] py-3 px-5 hover:bg-gray-50 transition-colors duration-150">
                  <div className="col-span-1 text-gray-600">{index + 1}</div>
                  <div className="col-span-3 text-gray-800">{data.name}</div>
                  <div className="col-span-3 text-gray-800">{data.username}</div>
                  <div className="col-span-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      data.type === 'admin' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {data.type}
                    </span>
                  </div>
                  <div className="col-span-3 flex gap-2">
                    <button 
                      onClick={() => getUserData(data.id)}
                      className="bg-[#123E59] p-2 rounded-md hover:bg-[#0f2d44] transition-colors duration-200"
                      title="Edit User"
                    >
                      <BiEdit className="text-white text-lg" />
                    </button>
                    <button  
                      onClick={() => handleDeleteUser(data.id)}
                      className="bg-[#DC3545] p-2 rounded-md hover:bg-[#8d0311] transition-colors duration-200"
                      title="Edit User"
                    >
                      <MdDeleteForever className="text-white text-xl" />
                    </button>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="text-center py-8 text-gray-500">
              No users found. Click &rdquo;New User&rdquo; to add your first user.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Separate Modal Component to ensure fresh instance each time
const Modal = ({ 
  userData, 
  errorMessage,
  successMessage,
  isSubmitting, 
  onInputChange, 
  onSubmit, 
  onClose,
  refs 
}) => {
  // Force a unique key to ensure fresh render
  const modalKey = useRef(Date.now())

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div 
      key={modalKey.current}
      className="fixed top-0 left-0 right-0 bottom-0 bg-[#7f7f7f70] flex justify-center z-50"
      onClick={handleOverlayClick}
    >
      <div 
        className="w-2/4 bg-white h-fit mt-8 rounded-lg shadow-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xl border-b border-[#989fa842] py-5 px-6">
          New User
        </div>
        {
          successMessage  && <Alert severity="success">User Saved.</Alert>
        }
        {
           errorMessage && <Alert severity="error">User Not Saved.</Alert>
        }
        <div className="px-6 py-7">
          <form ref={refs.formRef} onSubmit={onSubmit}>
            <div className="mt-5">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name *</label>
              <input 
                ref={refs.nameInputRef}
                type="text" 
                name="name" 
                id="name" 
                value={userData.name} 
                onChange={(e) => onInputChange('name', e.target.value)} 
                className="mt-1 border border-[#7f7f7f70] p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent" 
                autoComplete="off"
                placeholder="Enter full name"
                // disabled={isSubmitting}
                autoFocus
              />
            </div>          
            <div className="mt-5">
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username *</label>
              <input 
                ref={refs.usernameInputRef}
                type="text"  
                value={userData.username} 
                onChange={(e) => onInputChange('username', e.target.value)} 
                name="username" 
                id="username" 
                className="mt-1 border border-[#7f7f7f70] p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent" 
                autoComplete="off"
                placeholder="Enter username"
                // disabled={isSubmitting}
              />
            </div>          
            <div className="mt-5">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password *</label>
              <input 
                ref={refs.passwordInputRef}
                type="password" 
                name="password" 
                id="password"  
                value={userData.password} 
                onChange={(e) => onInputChange('password', e.target.value)} 
                className="mt-1 border border-[#7f7f7f70] p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent" 
                autoComplete="new-password"
                placeholder="Enter password"
                // disabled={isSubmitting}
              />
            </div>          
            <div className="mt-5">
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">User Type *</label>
              <select
                ref={refs.typeSelectRef}
                name="category"
                id="category"
                value={userData.type}
                onChange={(e) => onInputChange('type', e.target.value)}
                className="mt-1 border border-[#7f7f7f70] p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent"
                // disabled={isSubmitting}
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
                // disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : 'Save'}
              </button>
              <button 
                type="button" 
                className="p-3 bg-[#6C757D] w-20 rounded-md text-white hover:bg-[#5a6268] transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed" 
                onClick={onClose}
                // disabled={isSubmitting}
              >
                Close
              </button>
            </div>
          </form>
        </div>            
      </div>
    </div>
  )
}
const EditModal = ({ 
  userData, 
  errorMessage,
  successMessage,
  isSubmitting, 
  onInputChange, 
  updateRecord, 
  onClose,
}) => {
  // Force a unique key to ensure fresh render
  const modalKey = useRef(Date.now())

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div 
      key={modalKey.current}
      className="fixed top-0 left-0 right-0 bottom-0 bg-[#7f7f7f70] flex justify-center z-50"
      onClick={handleOverlayClick}
    >
      <div 
        className="w-2/4 bg-white h-fit mt-8 rounded-lg shadow-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xl border-b border-[#989fa842] py-5 px-6">
          {`Update ${userData.name} information`}
        </div>
        {
          successMessage  && <Alert severity="success">User information updated.</Alert>
        }
        {
           errorMessage && <Alert severity="error">Failed to update user information.</Alert>
        }
        <div className="px-6 py-7">
          <form  onSubmit={updateRecord}>
            <div className="mt-5">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name *</label>
              <input 
                
                type="text" 
                name="name" 
                id="name" 
                value={userData.name} 
                onChange={(e) => onInputChange('name', e.target.value)} 
                className="mt-1 border border-[#7f7f7f70] p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent" 
                autoComplete="off"
                placeholder="Enter full name"
                // disabled={isSubmitting}
                autoFocus
              />
            </div>          
            <div className="mt-5">
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username *</label>
              <input 
                
                type="text"  
                value={userData.username} 
                onChange={(e) => onInputChange('username', e.target.value)} 
                name="username" 
                id="username" 
                className="mt-1 border border-[#7f7f7f70] p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent" 
                autoComplete="off"
                placeholder="Enter username"
                // disabled={isSubmitting}
              />
            </div>          
                      
            <div className="mt-5">
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">User Type *</label>
              <select
                
                name="category"
                id="category"
                value={userData.type}
                onChange={(e) => onInputChange('type', e.target.value)}
                className="mt-1 border border-[#7f7f7f70] p-3 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-[#123E59] focus:border-transparent"
                // disabled={isSubmitting}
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
                // disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : 'Save'}
              </button>
              <button 
                type="button" 
                className="p-3 bg-[#6C757D] w-20 rounded-md text-white hover:bg-[#5a6268] transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed" 
                onClick={onClose}
                // disabled={isSubmitting}
              >
                Close
              </button>
            </div>
          </form>
        </div>            
      </div>
    </div>
  )
}

export default Users