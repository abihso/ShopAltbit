/* eslint-disable prettier/prettier */
import { useEffect, useState } from "react"
import { Alert } from "@mui/material";

const Settings = () => {
  const [successMessage, setSuccessMessage] = useState(false);
  const [data, setData] = useState(
    {
      id:"",
      name: "",
      contact: "",
      email: "",
      img: null,
      information:""
    }
  )
   useEffect(() => {
        async function fetch() {
          const response = await window.electronAPI.getSettings.getSettings();
          console.log(response)
          setData(response)
        }
        fetch()
   }, [])
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setData({ ...data, img: reader.result });
    reader.readAsDataURL(file);
  }
  const updateSettings = async (e) => {
    e.preventDefault()
    const response = await window.electronAPI.updateSettings.updateSettings(data);
    console.log(response)
    setSuccessMessage(true);
    setTimeout(() => setSuccessMessage(false), 2000);
  }
  return (
    <div className="pt-10" >
      {successMessage && <Alert severity="success">System information updated successfully</Alert>}
        <form onSubmit={updateSettings}>
         <div>
           <label htmlFor="Systemname">System Name</label> <br />
           <input type="text" value={data.name} onChange={(e)=> setData({...data,name:e.target.value})} id="Systemname" className="border border-[#7f7f7f70] p-2 w-full rounded-md" />
         </div>
         <div className="mt-5" >
           <label htmlFor="Email">Email</label> <br />
           <input type="text" value={data.email} onChange={(e)=> setData({...data,email:e.target.value})} id="Email" className="border border-[#7f7f7f70] p-2 w-full rounded-md" />
        </div>
        <div className="mt-5" >
           <label htmlFor="Contact">Contact</label> <br />
           <input type="text" value={data.contact} onChange={(e)=> setData({...data,contact:e.target.value})} id="Contact" className="border border-[#7f7f7f70] p-2 w-full rounded-md" />
         </div>
         <div className="mt-5" >
           <label htmlFor="Content">About Content</label> <br />
           <textarea type="text" value={data.information} onChange={(e)=> setData({...data,information:e.target.value})} id="Content" className="border border-[#7f7f7f70] min-h-36 p-2 w-full rounded-md" />
        </div>
        <div className="mt-5" >
           <label htmlFor="Picture">Image</label> <br />
           <input type="file" name="Picture" id="Picture" onChange={handleFileChange} className="border border-[#7f7f7f70] p-2 w-full rounded-md" />
        </div>
        <div className="flex mb-10 justify-center items-center mt-10" >
            <button type="submit" className="w-28 rounded-md bg-[#123E59] text-white py-2" >Update</button>
        </div>
        </form>
    </div>
  )
}

export default Settings