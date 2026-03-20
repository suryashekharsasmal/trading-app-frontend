

import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { fetchMarketChart } from "../Auth/State/Coin/Actrion";

// টাইমলাইন ডেটা কনফিগ
// const timeSeries = [
//   { keyword:"DIGITAL_CURRENCY_DAY", key:"Daliy Time Series",lable: "1 Day", value: 1 },
//   { lable: "1 Week", value: 7 },
//   { lable: "1 Month", value: 30 },
// ];
const timeSeries = [
  { keyword:"DIGITAL_CURRENCY_DAY", key:"Daliy Time Series",lable: "1 Day", value: 1 },
  {keyword:"DIGITAL_CURRENCY_WEEK", key:"Weekly Time Series", lable: "1 Week", value: 7 },
  { keyword:"DIGITAL_CURRENCY_MONTHLY", key:"Monthly Time Series",lable: "1 Month", value: 30 },
];
const StockChart = ({coinId}) => {
  const dispatch=useDispatch()
  const {coin}=useSelector(store=>store)
  const [activeLable, setActiveLable] = useState(timeSeries[0]);

  // চার্টের ডেটা (ডেমো)
  const series = [{
    // data: [
    //   [1715314056815, 62940.26],
    //   [1715317421102, 62935.87],
    //   [1715320920068, 62765.37],
    //   [1715324474483, 63166.66],
    //   [1715328301821, 63067.15],
    //   [1715331725244, 63002.42],
    // ]
    data:coin.marketChart.data,
  }];

  const options = {
    chart: {
      id: "area-datetime",
      type: "area",
      height: 350,
      zoom: { autoScaleYaxis: true },
      toolbar: { show: false }, // ক্লিন লুকের জন্য টুলবার অফ
    },
    dataLabels: { enabled: false },
    xaxis: {
      type: "datetime",
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    colors: ["#2196f3"], // নীল রঙের চার্ট লাইন
    stroke: { width: 2 },
    grid: { borderColor: "#111" },
    theme: { mode: "dark" },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.8,
        opacityTo: 0.5,
        stops: [0, 100]
      }
    }
  };

  const handleActiveLable = (value) => {
    setActiveLable(value);
    // এখানে ভবিষ্যতে API কল যোগ করা হবে
  };

// useEffect(()=>
// dispatch(fetchMarketChart({coinId,days:30,jwt:localStorage.getItem("jwt")})),[
//   dispatch,coinId,activeLable
// ])
useEffect(() => {
    // coinId যদি অবজেক্ট হয় তবে এপিআই কল ভুল হবে, তাই চেক করুন
    if (coinId) {
      dispatch(fetchMarketChart({ 
        coinId: typeof coinId === 'object' ? coinId.coinId : coinId, 
        days: activeLable.value, 
        jwt: localStorage.getItem("jwt") 
      }));
    }
  }, [dispatch, coinId]);
  return (
    <div className="mt-5">
      {/* টাইমলাইন বাটনগুলো */}
      <div className="flex space-x-3 mb-5">
        {timeSeries.map((item) => (
          <Button
            key={item.lable}
            variant={activeLable === item.lable ? "default" : "outline"}
            onClick={() => handleActiveLable(item.lable)}
            className="rounded-full"
          >
            {item.lable}
          </Button>
        ))}
      </div>
      
      <div id="chart-timelines">
        <ReactApexChart 
          options={options} 
          series={series} 
          type="area" 
          height={350} 
        />
      </div>
    </div>
  );
};

export default StockChart; // এটা না থাকলে সাদা স্ক্রিন এরর আসবে

