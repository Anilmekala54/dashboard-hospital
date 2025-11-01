import React, { useEffect, useState } from "react";
import { Search, Ellipsis } from "lucide-react";

function PatientProfile() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const url = "https://fedskillstest.coalitiontechnologies.workers.dev";
    const auth = btoa("coalition:skills-test");

    fetch(url, {
      headers: { Authorization: `Basic ${auth}` },
    })
      .then(res => res.json())
      .then(data => setPatients(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 w-full max-w-[367px] mt-4 font-sans">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Patients</h2>
        <div className="flex items-center  px-3 py-2 rounded-full">
          <Search className="w-5 h-5 text-gray-500" />
        </div>
      </div>

      <div className="max-h-[1000px] overflow-y-auto custom-scrollbar">
        {patients.map((patient, index) => (
          <div
            key={index}
            className="flex justify-between items-center gap-3 py-3 border-b border-gray-100 last:border-none hover:bg-[#D8FCF7]"
          >
            <div className="flex gap-3 items-center ">
              <img
                src={patient.profile_picture}
                alt={patient.name}
                className="w-[40px] h-[40px] rounded-full object-cover"
              />
              <div>
                <p className="font-bold text-gray-800 text-[14px]">
                  {patient.name}
                </p>
                <p className="text-gray-500 text-[14px] font-normal">
                  {patient.gender}, {patient.age}
                </p>
              </div>
            </div>
            <Ellipsis className="text-gray-500 cursor-pointer hover:text-gray-700" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PatientProfile;
