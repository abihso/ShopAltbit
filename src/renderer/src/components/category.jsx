/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
import { MdDelete } from "react-icons/md"; 
import { BiSearchAlt } from "react-icons/bi"; 
import { useState, useEffect } from "react"
import { Alert } from "@mui/material";

const Category = () => {
const [preView, setPreview] = useState(false)
  const [successMessage, setSuccessMessage] = useState(false)
  const [errorMessage, setErrorMessage] = useState(false)
  const [deleteRecord, setDeleteRecord] = useState(1)
  const [data, setData] = useState({
    name: "",
    description:""
  })
  const [infor, setInfor] = useState([])
  const handleSubmit = async(e) => {
    e.preventDefault()
    if(data.name.length < 1 || data.description.length < 1) return 1
    try {
      const response = await window.electronAPI.addCategory.addCategory(data)
      if (response.success) {
        setDeleteRecord(pre => !pre)
        setSuccessMessage(true)
        setTimeout(() => {
          setSuccessMessage(false)
        }, 2000);
      } else {
        throw new Error("Failed to save category")
      }
    } catch (error) {
      setErrorMessage(true)
      setTimeout(() => setErrorMessage(false),2000)
    } finally {
      setData({
          name: "",
          description:""
      })
    }
  }
  useEffect(() => {
    const func = async () => {
      const data = await window.electronAPI.getCategories.getCategory()
      setInfor(data)
    }
    func()

  }, [deleteRecord])
  const handleDelete = async (id) => {
     const response  = await window.electronAPI.deleteCategory.deleteCategory(id)
    if (response) setDeleteRecord(pre => !pre)
  }
  const handleSearch = async (value) => {
     const response = await window.electronAPI.searchCategoryByValue.searchCategoryByValue(value);
    setInfor(response)
  }
  return (
    <div className="w-full h-full bg-[#F7FCFF] px-5 pt-2 " >
      {preView && (
        <div className="fixed top-0 left-0 right-0 bottom-0 bg-[#7f7f7f70] flex justify-center" >
          <div className="w-2/4 bg-white h-fit mt-12" >
            <div className="text-xl border-b border-[#989fa842] py-5 px-6" >
              Category Form
            </div>
            <div className="px-6 py-7">
              {
                successMessage && <Alert severity="success">Category saved  </Alert>
              }
              {
                errorMessage && <Alert severity="error">Failed to save information  </Alert>
              }
              <form action="" onSubmit={handleSubmit} method="post">
                <div>
                  <label htmlFor="name">Name</label> <br />
                  <input type="text" name="name" id="name" value={data.name} onChange={(e) => setData({...data,name:e.target.value})} className="border border-[#7f7f7f70] p-2 w-full rounded-md " />
                </div>
                <div className="mt-5" >
                  <label htmlFor="desc">Description</label> <br />
                  <textarea type="text" name="desc" value={data.description} onChange={(e) => setData({...data,description:e.target.value})} id="desc" className="border border-[#7f7f7f70] p-2 w-full rounded-md min-h-40" />
                </div>
                <div className="flex justify-end pr-5 border-t py-4 gap-3 border-[#7f7f7f70]" >
                  <button className="p-3 bg-[#28A745] w-20 rounded-md text-white" >Save</button>
                  <button className="p-3 bg-[#6C757D] w-20 rounded-md text-white" onClick={() => setPreview(pre => !pre)} >Close</button>
                </div>
              </form>
            </div>            
          
        </div>
      </div>
      )}
      <p className="text-[13px] " style={{ fontWeight: "bolder" }} >Welcome back,{window.localStorage.getItem("username").toLocaleUpperCase()}</p>
      <p className="text-[13px] mt-2" style={{ fontWeight: "bolder" }} >
        Categories Management
      </p>
      <div className="h-[530px] rounded-2xl text-white px-7 py-9 bg-[#3D3D46] mt-3" >
        <div className="flex justify-between" >
          <div className="w-full">
            <p>Categories</p>
          </div>
          <div className="w-full flex items-center">
            <BiSearchAlt className="text-2xl -mr-8" />
            <input type="search" placeholder="Search" onChange={(e) => handleSearch(e.target.value)} className="border rounded-2xl p-1 pl-10 w-full" id="" />
          </div>
          <div className="w-full flex justify-end">
            <button onClick={() => setPreview(pre => !pre)} className="bg-[#5F6361] w-32 rounded-[10px]" >Add Category</button>
          </div>
        </div>
        <div className="grid grid-cols-12 mt-6 ">
          <div className="col-span-1">#</div>
          <div className="col-span-3">Category</div>
          <div className="col-span-4">Description</div>
          <div className="col-span-2">Date</div>
          <div className="col-span-2 text-center">Action</div>
        </div>
        <div className="max-h-80 overflow-y-scroll min-h-80 custom-scroll">
         {/* Header Row */}
        {
          infor.map((item, index) => (
            <div key={index} className="grid grid-cols-12 mt-6 ">
              <div className="col-span-1 text-[12px]">{++index}</div>
              <div className="col-span-3 text-[12px]">{item.name}</div>
              <div className="col-span-4 text-[12px]">{item.description}</div>
              <div className="col-span-2 text-[12px]">{item.created_at}</div>
              <div className="col-span-2 text-center text-[12px] flex items-center justify-center">
                <MdDelete onClick={() => handleDelete(item.id)}  className="text-xl text-[#FF0000]" />
              </div>
            </div>
          ))
        }
         </div>
      </div>
  <style>{`
    .custom-scroll::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scroll::-webkit-scrollbar-track {
      background: #2f2f36;
      border-radius: 10px;
    }
    .custom-scroll::-webkit-scrollbar-thumb {
      background-color: #90E3FD;
      border-radius: 10px;
      transition: background-color 0.3s ease;
    }
    .custom-scroll::-webkit-scrollbar-thumb:hover {
      background-color: #66d1fa;
    }
  `}</style>
    </div>
  )
}

export default Category