import React from "react";
import { Ellipsis } from "lucide-react";

function DiagnosticList({ diagnosticList = [] }) {
  if (!diagnosticList.length) return null;

  return (
    <div className="bg-white rounded-[16px] shadow-md p-6 w-full mt-6 font-sans">
     
      <h1 className="text-[24px] font-bold text-gray-800 mb-4">
        Diagnostic List
      </h1>

     
      <div className="hidden md:block">
       
        <div className="grid grid-cols-3 bg-[#F8F4FC] px-4 py-3 rounded-lg text-gray-600 font-semibold text-sm justify-around gap-1">
          <p className="">Problem/Diagnosis</p>
          <p className="">Description</p>
          <p className="text-center">Status</p>
        </div>

      
        <div className="divide-y divide-gray-100 max-h-[250px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
          {diagnosticList.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-3 items-start px-4 py-4 text-gray-700 hover:bg-gray-50 transition-colors duration-150"
            >
          
              <p className="font-medium text-[15px]">{item.name}</p>

             
              <p className="text-sm text-gray-500 ">
                {item.description}
              </p>

           
              <div className="flex justify-center gap-2">
                <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    item.status === "Cured"
                      ? " text-gray-700"
                      : item.status === "Under Observation"
                      ? " text-gray-700"
                      : " text-gray-700"
                  }`}
                >
                  {item.status}
                </span>
              
              </div>
            </div>
          ))}
        </div>
      </div>

     
      <div className="md:hidden flex flex-col gap-3 mt-2">
        {diagnosticList.map((item, i) => (
          <div
            key={i}
            className="bg-gray-50 p-3 rounded-lg shadow-sm border border-gray-100"
          >
            <div className="flex justify-between  mb-2">
              <p className="font-semibold text-gray-800">{item.name}</p>
              <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    item.status === "Cured"
                      ? " text-gray-700"
                      : item.status === "Under Observation"
                      ? " text-gray-700"
                      : " text-gray-700"
                  }`}
                >
                  {item.status}
                </span>
              
            </div>
            <p className="text-sm text-gray-500">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DiagnosticList;
