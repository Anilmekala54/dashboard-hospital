import React, { useState } from "react";
import doctorImage from "../assets/TestLogo.svg";
import profile from "../assets/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc@2x.png";
import {
  House,
  Users,
  Calendar,
  MessageSquare,
  Settings,
  EllipsisVertical,
  Menu,
  X,
  Dock,
} from "lucide-react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 left-0 w-full bg-white px-3 sm:px-5 md:px-8 py-3 sm:py-4 border-b border-gray-200 shadow-sm flex items-center justify-between z-50 rounded-[40px] sm:rounded-[60px] md:rounded-[70px]">
      {/* Logo */}
      <div className="flex items-center flex-wrap gap-2">
        <img
          src={doctorImage}
          className="rounded-full w-[120px] sm:w-[150px] md:w-[180px] lg:w-[210px] h-[35px] sm:h-[40px] object-contain"
          alt="Clinic Logo"
        />
      </div>

     
      <nav className="hidden md:flex flex-1 justify-center">
        <ul className="flex items-center gap-2 lg:gap-4 flex-wrap justify-center">
          <li className="flex items-center px-3 lg:px-4 py-2 rounded-full cursor-pointer font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
            <House className="w-5 h-5 mr-2" />
            <span>Overview</span>
          </li>

          <li className="flex items-center px-3 lg:px-4 py-2 rounded-full cursor-pointer font-semibold bg-[#01F0D0] text-gray-900 transition-colors">
            <Users className="w-5 h-5 mr-2" />
            <span>Patients</span>
          </li>

          <li className="flex items-center px-3 lg:px-4 py-2 rounded-full cursor-pointer font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
            <Calendar className="w-5 h-5 mr-2" />
            <span>Schedule</span>
          </li>

          <li className="flex items-center px-3 lg:px-4 py-2 rounded-full cursor-pointer font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
            <MessageSquare className="w-5 h-5 mr-2" />
            <span>Message</span>
          </li>

          <li className="flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full cursor-pointer font-semibold text-gray-600 hover:bg-gray-100 transition">
            <Dock className="w-5 h-5" />
            <span>Transactions</span>
          </li>
        </ul>
      </nav>

      
      <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
        <img
          src={profile}
          className="w-[40px] sm:w-[44px] h-[40px] sm:h-[44px] rounded-full object-cover"
          alt="Dr. Jose Simmons"
        />
        <div className="flex flex-col leading-tight">
          <p className="font-bold text-[#072635] text-sm md:text-base text-nowrap">
            Dr. Jose Simmons
          </p>
          <p className="text-[#707070] text-xs md:text-sm text-nowrap">
            General Practitioner
          </p>
        </div>
        <div className="flex items-center gap-1 sm:gap-2 ml-1 sm:ml-2">
          <Settings className="text-gray-500 w-5 h-5 cursor-pointer hover:text-gray-700" />
          <EllipsisVertical className="text-gray-500 w-5 h-5 cursor-pointer hover:text-gray-700" />
        </div>
      </div>

    
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-gray-700 hover:text-gray-900 focus:outline-none"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

     
      {menuOpen && (
        <div className="absolute top-[70px] left-0 w-full bg-white border-t border-gray-200 shadow-md rounded-b-2xl p-4 md:hidden animate-slideDown">
          <ul className="flex flex-col  gap-3 text-gray-700 font-semibold">
            <li className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition">
              <House className="w-5 h-5" /> Overview
            </li>
            <li className="flex items-center gap-2 p-2 rounded-lg bg-[#01F0D0] text-gray-900 transition">
              <Users className="w-5 h-5" /> Patients
            </li>
            <li className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition">
              <Calendar className="w-5 h-5" /> Schedule
            </li>
            <li className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition">
              <MessageSquare className="w-5 h-5" /> Message
            </li>
            <li className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition">
              <Dock className="w-5 h-5" /> Transactions
            </li>

          
            <div className="border-t border-gray-200 mt-3 pt-3 flex items-center gap-3">
              <img
                src={profile}
                className="w-[40px] h-[40px] rounded-full object-cover"
                alt="Dr. Jose Simmons"
              />
              <div>
                <p className="font-bold text-[#072635] text-sm">
                  Dr. Jose Simmons
                </p>
                <p className="text-[#707070] text-xs">General Practitioner</p>
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <Settings className="text-gray-500 w-5 h-5 cursor-pointer hover:text-gray-700" />
                <EllipsisVertical className="text-gray-500 w-5 h-5 cursor-pointer hover:text-gray-700" />
              </div>
            </div>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
