import React, { useState } from "react";
import { Phone, Mail, Clock, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import GovernmentLogo from "../assets/govelogoo.png";
import SrilankaFlag from "../assets/Srilanka_flag.png";
import Logo from "../assets/logo.png";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Research", path: "/research" },
  { label: "Training & Certification", path: "/trainingandcertification" },
  { label: "Regularity Info", path: "/regularityinfo" },
  { label: "Industry Info", path: "/Industryinfo" },
  { label: "Support", path: "/support" },
  { label: "About Us", path: "/aboutus" },
];

// Reusable LanguageSwitcher
const LanguageSwitcher = ({ className = "", size = "h-10 text-sm" }) => (
  <div
    className={`flex bg-gray-200 rounded overflow-hidden items-center ${size} ${className}`}
  >
    <button className="px-4 bg-[#8DC63E] text-white h-full">සිං</button>
    <button className="px-4 text-gray-600 h-full">தமிழ்</button>
    <button className="px-4 text-gray-600 h-full">Eng</button>
  </div>
);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="w-full fixed top-0 z-50 shadow">
      {/* Top header */}
      <div className="bg-white shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-16 py-2">
          {/* Logos & Mobile Menu */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center space-x-2 md:space-x-3">
              <img
                src={GovernmentLogo}
                alt="Government Logo"
                className="h-10 md:h-14 w-auto pb-1"
              />
              <img src={Logo} alt="Main Logo" className="h-8 md:h-12 w-auto" />
            </div>
            <button
              className="md:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Desktop Contact Info */}
          <div className="hidden md:flex items-center space-x-6 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+94 011 234 34 45</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>info@cida.gov.lk</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Mon - Fri: 8:30 - 4:15</span>
            </div>
            <img src={SrilankaFlag} alt="Sri Lanka Flag" className="w-6 h-4" />
            <LanguageSwitcher />
          </div>
        </div>

        {/* Mobile Contact */}
        <div className="md:hidden px-4 py-2 bg-gray-50 text-sm text-gray-600 overflow-x-auto flex space-x-4">
          <div className="flex items-center space-x-2 shrink-0">
            <Phone className="w-4 h-4" />
            <span>+94 011 234 34 45</span>
          </div>
          <div className="flex items-center space-x-2 shrink-0">
            <Mail className="w-4 h-4" />
            <span>info@cida.gov.lk</span>
          </div>
          <div className="flex items-center space-x-2 shrink-0">
            <Clock className="w-4 h-4" />
            <span>8:30 - 4:15</span>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-[#8DC63E] w-full">
        {/* Desktop Nav */}
        <nav className="hidden md:flex justify-end px-10 md:px-16 py-6 space-x-12">
          {navItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={index}
                to={item.path}
                className="group relative font-medium text-sm lg:text-base text-white"
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-1 h-0.5 bg-white transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden flex flex-col p-5 bg-[#7cb42e] space-y-1">
            {navItems.map((item, index) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={index}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`font-medium py-2 px-3 rounded text-white ${
                    isActive ? "bg-[#6aa326]" : "hover:bg-[#6aa326]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="flex justify-center mt-2 pt-2 border-t border-green-100">
              <LanguageSwitcher className="h-8 text-sm" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
