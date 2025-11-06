/* eslint-disable prettier/prettier */
import { BiEdit } from "react-icons/bi"; 
import { BiDownArrow } from "react-icons/bi"; 
import { AiOutlinePlus } from "react-icons/ai"; 
import { MdDelete } from "react-icons/md"; 
import { AiFillEye } from "react-icons/ai"; 
import {useEffect,useState} from "react"
import { useNavigate } from "react-router-dom";
import { Alert } from "@mui/material";

const Orders = () => {
  const navigate = useNavigate()
  const [preView, setPreview] = useState(false)
  const [preViewUpdate, setPreviewUpdate] = useState(false)
  const [orders, setOrders] = useState([])
  const [items,setItems] = useState([])
  const [data, setData] = useState({})
  const [refresh, setRefresh] = useState(1)
  const [update,setUpdate] = useState(false)
  let sum = 0
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersData] = await Promise.all([
          window.electronAPI.getOrders.getOrders(),
          window.electronAPI.dashboard.dashboard(),
        ]);

        setOrders(ordersData);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchData();
  }, [refresh]);
  const fetchItemData =async (id) => {
    const response = await window.electronAPI.getOrder.getOrder(id);
    setItems(JSON.parse(response.items))
    setData(response)
  }
  const handleDelete = async (id) => {
    const response = await window.electronAPI.deleteOrder.deleteOrder(id);
    if(response) setRefresh(pre => pre + 1)
    
  };

  const handleSearch = async (value) => {
     const response = await window.electronAPI.searchByValue.searchByValue(value);
    setOrders(response)
  }
  const updateRecord = async (e) => {
    e.preventDefault()
    const response = await window.electronAPI.updateOrder.updateOrder(data);
    setUpdate(true)
    setTimeout(() => {
      setUpdate(false)
    }, 2000);
   if(response) setRefresh(pre => pre + 1)
  }
  return (
    <div className="w-full h-full bg-[#F7FCFF] px-5 " >
      {
        preViewUpdate && (
          <div className="fixed top-0 left-0 right-0 bottom-0 bg-[#ffffff5d] flex justify-center" >
          <div className="w-3/4 flex justify-center items-center " >
            <div className="text-white bg-[#080808af] rounded-[10px] w-3/4 p-4" >
              <form onSubmit={updateRecord} >
                {
                    update && (
                     <Alert severity="success">Order updated</Alert>
                  )
                }
                <div>
                  <label htmlFor="id">Transaction ID</label><br />
                  <input type="text" disabled value={data.order_number} className="border w-full p-1"/>
                </div>
                <div className="mt-2" >
                  <label htmlFor="date">Date</label><br />
                  <input type="text" disabled value={data.created_at} className="border w-full p-1"/>
                </div>
                <div className="mt-2">
                  <label htmlFor="amount">Amount</label><br />
                  <input type="number" value={data.total_amount} onChange={(e) => setData({...data,total_amount : e.target.value})} className="border w-full p-1"/>
                </div>
                <div className="mt-2">
                  <label htmlFor="sales_agent">Sales Agent</label><br />
                  <input type="text" value={data.agent} onChange={(e) => setData({...data,agent : e.target.value})} className="border w-full p-1"/>
                </div>
                <div className="mt-2">
                  <label htmlFor="status">Status</label><br />
                  <select value={data.status} onChange={(e) => setData({...data,status : e.target.value})}  id="status" className="border w-full p-1 ">
                    <option value="Paid" className="text-black">Paid</option>
                    <option value="Not Paid"  className="text-black" >Not Paid</option>
                  </select>
                </div>
                <div className="flex justify-center gap-2 mt-4" >
                  <button type="submit" className="bg-[#07fa30] py-1 w-36 rounded-xl" >Update</button>
                  <button type="reset" className="bg-[#fa0f07] py-1 w-36 rounded-xl" onClick={() => setPreviewUpdate(false)} >Close</button>
                </div>
              </form>
              </div>
              <div>
              </div>
          </div>
      </div>
        )
      }
       {preView && (
        <div className="fixed top-0 left-0 right-0 bottom-0 bg-[#7f7f7f70] flex justify-center" >
          <div className="w-2/4 bg-white h-fit mt-12" >
            <div className="text-xl border-b border-[#989fa842] py-5 px-6" >
              Order Details
            </div>
            <p className="text-center py-5" >Reciept</p>
            <div className="flex justify-center " >
            <div className="w-2/3 text-sm border-t py-4 border-[#7f7f7f70]" >
                <p>Order Number: { data.order_number}</p>
              <p></p>
            </div>
          </div>
            <div className="flex justify-center " >
            <div className="w-2/3 text-sm border-t py-4 border-[#7f7f7f70]" >
              <p>Order List</p>
              <div className="grid grid-cols-12" >
                  <div className="col-span-3" >QTY</div>
                  <div className="col-span-3" >Order</div>
                  <div className="col-span-6 text-right" >Amount</div>
              </div>
              <div className="max-h-20 overflow-y-scroll" >
                {
                  items.map((item, index) => {
                    sum += item.amount
                    console.log(item)
                  return <div key={index} className="grid grid-cols-12" >
                          <div className="col-span-3" > {item.qty} </div>
                          <div className="col-span-3" >{item.name} <br /> <span className="text-[9px]" >({item.price})</span> </div>
                          <div className="col-span-6 text-right" > {Number(item.amount).toLocaleString("en-GH", {style: "currency",currency: "GHS",})}</div>
                        </div>
                        })
                      }
              </div>
            </div>
          </div>
            <div className="flex justify-center " >
              <div className="w-2/3 text-sm border-y py-4 border-[#7f7f7f70]" >
               <div className="flex justify-between" >
                <p>Total Amount</p>
                  <p> {Number(sum).toLocaleString("en-GH", {style: "currency",currency: "GHS",})}</p>
               </div>
               <div className="flex justify-between" >
                <p>Amount Tendered</p>
                  <p>{Number( data.total_tendered ).toLocaleString("en-GH", {style: "currency",currency: "GHS",})} </p>
               </div>
               <div className="flex justify-between" >
                <p>Change</p>
                  <p> {Number( data.total_tendered - sum ).toLocaleString("en-GH", {style: "currency",currency: "GHS",})}</p>
               </div>
              </div>
          </div>
          <div className="flex justify-center pt-3 " >
              Order No. <br /> { data.order_number}
          </div>
          <div className="flex justify-end pr-5 border-t py-4 gap-3 border-[#7f7f7f70]" >
              {/* <button onClick={() => window.print()} className="p-3 bg-[#28A745] w-20 rounded-md text-white" >Print</button> */}
              <button className="p-3 bg-[#6C757D] w-20 rounded-md text-white" onClick={() => setPreview(pre => !pre)} >Close</button>
          </div>
        </div>
      </div>
      )}
      <p className="text-[13px]" style={{ fontWeight: "bolder" }} >Welcome back,{window.localStorage.getItem("username").toLocaleUpperCase()}</p>
      <p className="text-[13px] mt-2" style={{ fontWeight: "bolder" }} >
        Orders
      </p>
      <div className = "h-[500px] bg-[#3D3D46] text-white px-4 mt-3 rounded-[10px]" >
        <div className=" grid grid-cols-12 items-center py-2 px-4 pt-8" >
          <div className="col-span-4">Orders</div>
          <div className=" col-span-8 flex justify-between items-center" >
              <div>
              <input type="search" onChange={(e) => handleSearch(e.target.value)} className="border pl-5 border-white rounded-2xl text-white" placeholder="search" id="" />
              </div>
              <div className="flex justify-between gap-2" >
                <button onClick={() => setRefresh(pre => pre + 1)} className="bg-[#5F6361] w-20 rounded-[6px]" >All</button>
                <button  onClick={() => navigate("/orders")} className="bg-[#5F6361] w-20 rounded-[6px] flex justify-center items-center" ><AiOutlinePlus />New</button>
              </div>
              <div >
                <p className="flex items-center text-[12px] gap-1 cursor-pointer" >Today<span className=""> <BiDownArrow /></span></p>
              </div>
          </div>
        </div>
        <div className="grid grid-cols-12 text-white mt-8">
          <div className="col-span-1 text-[12px]">S/n</div>
          <div className="col-span-2 text-[12px]">Transaction ID</div>
          <div className="col-span-2 text-[12px]">Date</div>
          <div className="col-span-1 text-[12px]">Amount</div>
          <div className="col-span-2 text-[12px]">Sales Agent</div>
          <div className="col-span-2 text-center text-[12px]">Status</div>
          <div className="col-span-2 text-center text-[12px]">Action</div>
        </div>

          {/* Scrollable Section */}
        <div className="max-h-80 overflow-y-scroll min-h-80 custom-scroll">
          {/* Example Row */}
          {
                  orders.map((order, index) => (
              <div key={index} className="grid grid-cols-12 text-white border-b border-[#d4c3c3a9] py-2">
            <div className="col-span-1 text-[12px]">{++index}</div>
            <div className="col-span-2 text-[12px]">{order.order_number}</div>
            <div className="col-span-2 text-[12px]">{order.created_at}</div>
            <div className="col-span-1 text-[12px]"> {Number(order.total_amount).toLocaleString("en-GH", {
                    style: "currency",
                    currency: "GHS",
                  })}</div>
            <div className="col-span-2 text-[12px]">{order.agent}</div>
            <div className="col-span-2 text-center text-[12px]">{order.status}</div>
            <div className="col-span-2 flex gap-2 justify-center items-center text-center text-[12px]">
              <BiEdit onClick={() => {
                setPreviewUpdate(true)
                fetchItemData(order.id)
              }} className="text-xl text-[#00E3FF]" />
              <AiFillEye  onClick={() => {
                      fetchItemData(order.id)
                      setPreview(pre => !pre)
                        }} className="text-xl text-[#00E3FF]" />
              <MdDelete onClick={() => handleDelete(order.id)} className="text-xl text-[#ff0000ab]" />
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
export default Orders