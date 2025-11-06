/* eslint-disable prettier/prettier */
import { useEffect, useState } from "react";
import { BarChart } from "@mui/x-charts/BarChart";

const chartSetting = { 
  yAxis: [{ label: "Sales (₵)", width: 60 }],
  height: 200,
};

const BarsDataset = () => {
  const [dataset, setDataset] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await window.electronAPI.dashboard.dashboard();

        // Map months 01–12 to Jan–Dec
        const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"];

        // Initialize all months to 0
        const monthlyData = monthNames.map((month) => ({
          month,
          total: 0,
        }));

        // Fill in data from DB
        data.monthlySales?.forEach((row) => {
          const index = parseInt(row.month, 10) - 1;
          if (index >= 0 && index < 12) {
            monthlyData[index].total = row.total || 0;
          }
        });

        setDataset(monthlyData);
      } catch (err) {
        console.error("Error loading monthly sales:", err);
      }
    };

    fetchData();
  }, []);

  function valueFormatter(value) {
    return `₵${value.toFixed(2)}`;
  }

  return (
    <BarChart
      dataset={dataset}
      xAxis={[{ dataKey: "month" }]}
      series={[{ dataKey: "total", label: "Monthly Sales", valueFormatter }]}
      {...chartSetting}
    />
  );
};

export default BarsDataset;
