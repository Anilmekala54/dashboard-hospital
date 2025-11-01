import React from "react";
import { Line } from "react-chartjs-2";
import { ChevronDown } from "lucide-react";
import DiagnosticList from "./DiagnosticList";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import ArrowUp from "../assets/ArrowUp.svg";
import ArrowDown from "../assets/ArrowDown.svg";
import Heart from "../assets/respiratory rate.svg";
import HeartBeat from "../assets/HeartBPM.svg";
import temperature from "../assets/temperature.svg";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function DiagnosisHistory({ diagnosisHistory = [], diagnosticList = [] }) {
  if (!diagnosisHistory.length) return null;

  const items = [...diagnosisHistory].reverse();
  const labels = items.map((item) => `${item.month} ${item.year}`);
  const systolic = items.map((item) => item?.blood_pressure?.systolic?.value);
  const diastolic = items.map((item) => item?.blood_pressure?.diastolic?.value);

  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolic,
        borderColor: "#E26EE5",
        backgroundColor: "rgba(226,110,229,0.15)",
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#E26EE5",
      },
      {
        label: "Diastolic",
        data: diastolic,
        borderColor: "#8B5CF6",
        backgroundColor: "rgba(139,92,246,0.15)",
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: "#8B5CF6",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#111827",
        titleColor: "#fff",
        bodyColor: "#fff",
        displayColors: false,
        mode: "index",
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#6B7280", font: { size: 11 } },
      },
      y: {
        grid: { color: "#E5E7EB" },
        ticks: { color: "#6B7280", stepSize: 20 },
        min: 60,
        max: 180,
      },
    },
  };

  const latest = diagnosisHistory[0];
  const respiratory = latest?.respiratory_rate;
  const temperatureData = latest?.temperature;
  const heart = latest?.heart_rate;

  return (
    <div className="w-full">
    
      <div className="bg-white rounded-[16px] shadow-md p-4 sm:p-6 w-full mt-6 font-sans">
        <h1 className="text-[20px] sm:text-[24px] font-bold text-gray-800 mb-4 ">
          Diagnosis History
        </h1>

       
        <div className="flex flex-col flex-wrap lg:flex-row gap-4 bg-[#f8f4fc] rounded-[12px] p-3 sm:p-4 mt-6">
        
          <div className="flex-1 w-full">
            <div className="flex justify-between items-center mb-2">
              <p className="text-[16px] sm:text-[18px] font-semibold text-gray-700">
                Blood Pressure
              </p>
              <div className="flex items-center gap-1 text-xs text-gray-500 cursor-pointer">
                Last 6 months <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div className="h-[220px] sm:h-[260px] md:h-[300px]">
              <Line data={data} options={options} />
            </div>
          </div>

          
          <div className="flex flex-row sm:flex-col justify-between lg:justify-start items-start sm:items-start gap-4 lg:pl-6 lg:min-w-[180px] w-full sm:w-auto">
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E26EE5]" />
                <span className="text-sm text-gray-700 font-medium">
                  Systolic
                </span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-gray-900">
                {latest?.blood_pressure?.systolic?.value ?? "—"}
              </p>
              <div className="flex items-center gap-2 mb-2">
                <img src={ArrowUp} alt="Up" className="w-3 h-3" />
                <p className="text-xs text-gray-500">Higher than Average</p>
              </div>
            </div>

            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]" />
                <span className="text-sm text-gray-700 font-medium">
                  Diastolic
                </span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-gray-900">
                {latest?.blood_pressure?.diastolic?.value ?? "—"}
              </p>
              <div className="flex items-center gap-2 mb-2">
                <img src={ArrowDown} alt="Down" className="w-3 h-3" />
                <p className="text-xs text-gray-500">Lower than Average</p>
              </div>
            </div>
          </div>
        </div>

        
        <div className="mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
           
            <div className="bg-[#E0F3FA] p-4 rounded-[12px]">
              <div className="flex flex-col gap-2 items-start">
                <img
                  src={Heart}
                  alt="respiratory"
                  className="w-[64px] sm:w-[80px] md:w-[96px] h-auto"
                />
                <p className="text-[15px] sm:text-[16px] font-medium">
                  Respiratory Rate
                </p>
                <p className="text-[26px] sm:text-[30px] font-semibold">
                  {respiratory?.value ?? "—"} bpm
                </p>
                <p className="text-[13px] sm:text-[14px] text-gray-500">
                  {respiratory?.levels ?? ""}
                </p>
              </div>
            </div>

           
            <div className="bg-[#FFE6E9] p-4 rounded-[12px]">
              <div className="flex flex-col gap-2 items-start">
                <img
                  src={temperature}
                  alt="temperature"
                  className="w-[64px] sm:w-[80px] md:w-[96px] h-auto"
                />
                <p className="text-[15px] sm:text-[16px] font-medium">
                  Temperature
                </p>
                <p className="text-[26px] sm:text-[30px] font-semibold">
                  {temperatureData?.value ?? "—"}°F
                </p>
                <p className="text-[13px] sm:text-[14px] text-gray-500">
                  {temperatureData?.levels ?? ""}
                </p>
              </div>
            </div>

            
            <div className="bg-[#FFE6F1] p-4 rounded-[12px]">
              <div className="flex flex-col gap-2 items-start">
                <img
                  src={HeartBeat}
                  alt="heart"
                  className="w-[64px] sm:w-[80px] md:w-[96px] h-auto"
                />
                <p className="text-[15px] sm:text-[16px] font-medium">
                  Heart Rate
                </p>
                <p className="text-[26px] sm:text-[30px] font-semibold">
                  {heart?.value ?? "—"} bpm
                </p>
                <div className="flex items-center gap-2 mt-2">
                  {heart?.levels?.toLowerCase().includes("lower") ? (
                    <img src={ArrowDown} alt="Down" className="w-3 h-3" />
                  ) : (
                    <img src={ArrowUp} alt="Up" className="w-3 h-3" />
                  )}
                  <p className="text-xs text-gray-500">{heart?.levels ?? ""}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="mt-6">
        <DiagnosticList diagnosticList={diagnosticList} />
      </div>
    </div>
  );
}

export default DiagnosisHistory;
