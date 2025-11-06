/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
import { RiArrowDropDownLine } from "react-icons/ri"; 
import { useEffect, useState } from "react";
import BarsDataset from "./chart";
const Home = () => {
  const [orders, setOrders] = useState([]);
  const [dashboard, setDashboard] = useState({});
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersData, dashboardData] = await Promise.all([
          window.electronAPI.getOrders.getOrders(),
          window.electronAPI.dashboard.dashboard("2025"),
        ]);

        setOrders(ordersData);
        setDashboard(dashboardData);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchData();
  }, []);

  // Prepare chart data
  const chartData = [
    { name: "Today's Sales", count: dashboard?.todayOrders ?? 0 },
    { name: "This Month", count: dashboard?.thisMonthOrders ?? 0 },
    { name: "Last Month", count: dashboard?.lastMonthOrders ?? 0 },
    // { name: "Users", count: dashboard?.users ?? 0 },
  ];
const formatMoney = (v) =>
    Number(v || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
   <div className="w-full h-full bg-[#F7FCFF] pl-5" >
      <p className="text-[13px]" style={{ fontWeight: "bolder" }} >Welcome back,{window.localStorage.getItem("username").toLocaleUpperCase()}</p>
      <p className="text-[13px] mt-2" style={{ fontWeight: "bolder" }} >
        Dashboard
      </p>
      <div className="h-64 mt-2 flex justify-between gap-5 " >
        <div className="h-full rounded-[10px] py-3 px-4 w-80 bg-[#3D3D46]" >
            <div className="h-20 text-white bg-[#335145] rounded-[10px] px-5 py-1" >
            <div className="text-[14px] mb-2 flex justify-between " >Total sales</div>
            {Number(dashboard.todaySales).toLocaleString("en-GH", {style: "currency",currency: "GHS",})}
            </div>
            <div className="flex justify-between gap-2 h-36 mt-2" >
              <div className="w-2/4 text-white h-full bg-[#5F6361] rounded-[10px] text-[12px] pt-4 text-center" >
                <p className="pb-4" >Last Week Sales</p>
                {Number(dashboard.lastWeekSales).toLocaleString("en-GH", {style: "currency",currency: "GHS",})}
              </div>
              <div className="w-2/4 h-full text-white text-[12px] pt-4 text-center bg-[#5F6361] rounded-[10px]" >
                <p className="pb-4" >Last Two Weeks</p>
                {dashboard.lastTwoWeeksSales}
              </div>
            </div>
        </div>
        <div className="h-full py-4 px-7 rounded-[10px] bg-[#3D3D46] w-full" >
          <p className="text-white" >Performance</p>
          <div>
            <BarsDataset />
          </div>
        </div>
      </div>
      <div className="h-64 mt-2 flex justify-between gap-5">
  <div className="h-full py-4 px-7 rounded-[10px] bg-[#3D3D46] w-full">
    <div className="flex justify-between items-center">
      <p className="text-white">Orders</p>
      <div className="flex items-center text-white">
        <span className="text-[12px]">Today</span>
        <RiArrowDropDownLine className="text-xl" />
      </div>
    </div>

    {/* Header Row */}
    <div className="grid grid-cols-12 text-white">
      <div className="col-span-2 text-[12px]">Transaction ID</div>
      <div className="col-span-2 text-[12px]">Date</div>
      <div className="col-span-2 text-[12px]">Amount</div>
      <div className="col-span-2 text-[12px]">Sales Agent</div>
      <div className="col-span-2 text-center text-[12px]">Status</div>
    </div>

    {/* Scrollable Section */}
    <div className="max-h-40 overflow-y-scroll min-h-44 custom-scroll">
      {/* Example Row */}
      {
              orders.map((order, index) => (
          <div key={index} className="grid grid-cols-12 text-white border-b border-[#d4c3c3a9] py-2">
        <div className="col-span-2 text-[12px]">{order.order_number}</div>
        <div className="col-span-2 text-[12px]">{order.created_at}</div>
        <div className="col-span-2 text-[12px]">{Number(order.total_amount).toLocaleString("en-GH", {style: "currency",currency: "GHS",})}</div>
        <div className="col-span-2 text-[12px]">{order.agent}</div>
        <div className="col-span-2 text-center text-[12px]">{order.status}</div>
      </div>
        ))
      }
    </div>
  </div>

  {/* Right Side Cards */}
  <div className="h-full rounded-[10px] py-3 px-4 w-80 bg-[#3D3D46]">
    <div className="h-20 flex justify-between gap-2">
      <div className="w-full flex flex-col items-center h-full bg-[#B0CEFF] p-2 rounded-[10px]">
        <p className="text-[#325044] text-[12px]" >Orders Today</p>
        <span className="text-[#025836] mt-3" >
          {
          dashboard.todayOrders
        }
        </span>
      </div>
      <div className="w-full flex flex-col items-center h-full bg-[#B0CEFF] p-2 rounded-[10px]">
        <p className="text-[#325044] text-[12px]" >Categories</p>
        <span className="text-[#025836] mt-3" >
          {
          dashboard.categories
        }
        </span>
      </div>
    
    </div>
    <div className="flex justify-between gap-2 h-36 mt-2">
      <div className="w-2/4 h-full flex flex-col items-center bg-[#5F6361] px-4 py-2 rounded-[10px]">
        <p className="text-[#eef5f2] text-[12px]">Products</p>
        <span className="text-white mt-3" >
            {
               dashboard.products
            }
        </span>
      </div>
      <div className="w-2/4 h-full flex flex-col items-center bg-[#5F6361] px-4 py-2 rounded-[10px]">
        <p className="text-[#eef5f2] text-[12px]">Users</p>
        <span className="text-white mt-3" >
            {
               dashboard.users
            }
        </span>
      </div>
    </div>
  </div>

  {/* Inline Scrollbar Style */}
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

    </div>
  );
};

export default Home;
