import React from "react";
import calender from "../assets/BirthIcon.svg";
import FemaleIcon from "../assets/FemaleIcon.svg";
import InsuranceIcon from "../assets/InsuranceIcon.svg";
import PhoneIcon from "../assets/PhoneIcon.svg";
import LabResults from "./LabResults";

function RightProfile({ patient }) {

  if (!patient ) {
    return null;
  }

  const {
    name,
    gender,
    age,
    profile_picture,
    date_of_birth,
    phone_number,
    emergency_contact,
    insurance_type,
  } = patient;

  return (
<div>
      <div className="bg-white rounded-2xl shadow-md p-5 w-full h-[800px] mt-6 font-sans">
      <div className="flex flex-col justify-center items-center gap-4">
        <img
          src={profile_picture}
          alt="Patient"
          className="w-[200px] h-[200px] rounded-full object-cover"
        />
        <h1 className="text-[24px] font-extrabold">{name}</h1>
      </div>

     
      <div className="mt-3 pt-3 flex items-center gap-3">
        <img
          src={calender}
          className="w-[42px] h-[42px] rounded-full object-cover"
          alt="Date of Birth"
        />
        <div>
          <p className="font-medium text-[#707070] text-[14px]">Date of Birth</p>
          <p className="text-[#072635] text-[16px] font-bold">
            {date_of_birth || "N/A"}
          </p>
        </div>
      </div>

      
      <div className="mt-3 pt-3 flex items-center gap-3">
        <img
          src={FemaleIcon}
          className="w-[42px] h-[42px] rounded-full object-cover"
          alt="Gender Icon"
        />
        <div>
          <p className="font-medium text-[#707070] text-[14px]">Gender</p>
          <p className="text-[#072635] text-[16px] font-bold">
            {gender || "N/A"}
          </p>
        </div>
      </div>

      
      <div className="mt-3 pt-3 flex items-center gap-3">
        <img
          src={PhoneIcon}
          className="w-[42px] h-[42px] rounded-full object-cover"
          alt="Phone Icon"
        />
        <div>
          <p className="font-medium text-[#707070] text-[14px]">Contact Info</p>
          <p className="text-[#072635] text-[16px] font-bold">
            {phone_number || "N/A"}
          </p>
        </div>
      </div>

      
      <div className="mt-3 pt-3 flex items-center gap-3">
        <img
          src={PhoneIcon}
          className="w-[42px] h-[42px] rounded-full object-cover"
          alt="Emergency Contact"
        />
        <div>
          <p className="font-medium text-[#707070] text-[14px]">
            Emergency Contact
          </p>
          <p className="text-[#072635] text-[16px] font-bold">
            {emergency_contact || "N/A"}
          </p>
        </div>
      </div>

  
      <div className="mt-3 pt-3 flex items-center gap-3">
        <img
          src={InsuranceIcon}
          className="w-[42px] h-[42px] rounded-full object-cover"
          alt="Insurance Icon"
        />
        <div>
          <p className="font-medium text-[#707070] text-[14px]">Insurance</p>
          <p className="text-[#072635] text-[16px] font-bold">
            {insurance_type || "N/A"}
          </p>
        </div>
      </div>

      <div className="flex justify-center items-center mt-6">
        <button className="bg-[#01F0D0] hover:bg-[#00c5a6] text-[#072635] font-bold text-[14px] w-[220px] h-[41px] rounded-[41px] transition">
          Show All Information
        </button>
      </div>
    </div>


    <div className="mt-4">
      <LabResults results={patient.lab_results} />
    </div>
</div>
  );
}

export default RightProfile;
