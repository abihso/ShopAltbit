import { BiPrinter } from "react-icons/bi"; 
/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
import { AiFillPrinter } from "react-icons/ai"; 
import DatePickerYearsOrder from '../MUI-Components/date'
import { useEffect, useState } from "react"
import { BiSearchAlt } from "react-icons/bi"; 

const SalesReport = () => {
  const [orders, setOrders] = useState([])
  const [refresh, setRefresh] = useState(1)
  const [show, setShow] = useState(true)
  let total = 0
    useEffect(() => {
      async function fetch() {
        const response = await window.electronAPI.getOrders.getOrders();
        console.log(response)
        setOrders(response)
      }
      fetch()
    }, [refresh])
  // const formatMoney = (v) => Number(v || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); 
  const handleSearch = async (value) => {
     const response = await window.electronAPI.searchByValue.searchByValue(value);
    setOrders(response)
  }
  return (
      <div className="w-full h-full bg-[#F7FCFF] px-5 pt-2 " >
         <p className="text-[13px] " style={{ fontWeight: "bolder" }} >Welcome back,{window.localStorage.getItem("username").toLocaleUpperCase()}</p>
         <p className="text-[13px] mt-2" style={{ fontWeight: "bolder" }} >
           Product Management
         </p>
         <div className="h-[530px] rounded-2xl text-white px-7 py-9 bg-[#3D3D46] mt-3" >
           <div className="flex justify-between" >
              <div className="w-1/2" >
                <p>Sales Report</p>
              </div>
              <div className="flex w-full justify-start items-center  gap-4" >
                <input type="date" onChange={(e) => handleSearch(e.target.value)} className="text-white border px-2 rounded-2xl py-1 w-48"/>
                <button onClick={() => setRefresh(pre => pre + 1)} className="p-2 w-40 bg-green-300 rounded-2xl hover:bg-[#3af01696] ml-1" >All</button>
                <button className="p-2 w-40 bg-green-400 rounded-2xl hover:bg-[#3af01696] ml-1 flex justify-center items-center gap-1" ><BiPrinter />Print</button>
              </div>
          
           </div>
           
            {/* Header Row */}
            <div className="grid grid-cols-12 text-white mt-8">
              <div className="col-span-1 text-[12px]">S/n</div>
              <div className="col-span-2 text-[12px]">Transaction ID</div>
              <div className="col-span-2 text-[12px]">Date</div>
              <div className="col-span-1 text-[12px]">Amount</div>
              <div className="col-span-2 text-[12px]">Sales Agent</div>
              <div className="col-span-2 text-center text-[12px]">Status</div>
            </div>
          <div className="max-h-80 overflow-y-scroll min-h-80 custom-scroll">
            {
            orders.map((item, index) => {
              total += item.total_amount
              return (
                <div key={index} className="grid grid-cols-12 text-white mt-8">
                <div className="col-span-1 text-[12px]">{ ++index}</div>
                <div className="col-span-2 text-[12px]">{ item.order_number }</div>
                  <div className="col-span-2 text-[12px]">{item.created_at}</div>
                <div className="col-span-1 text-[12px]"> {Number(item.total_amount).toLocaleString("en-GH", {
                    style: "currency",
                    currency: "GHS",
                  })}</div>
                <div className="col-span-2 text-[12px]">{ item.agent}</div>
                <div className="col-span-2 text-center text-[12px]">{ item.status }</div>
                </div>
              )
            })
            }
          </div>
          <div className="grid grid-cols-12" >
            <div className="col-span-8 flex justify-end" >
              <p>Total</p>
          </div>
          <div className="pl-4" >
            {Number(total).toLocaleString("en-GH", {
                    style: "currency",
                    currency: "GHS",
                  })}
          </div>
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

export default SalesReport