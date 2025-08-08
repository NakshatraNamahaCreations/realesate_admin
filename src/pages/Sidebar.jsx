import React, { useState } from "react";
import {
  FaHome,
  FaChartBar,
  FaBell,
  FaChartPie,
  FaHeart,
  FaWallet,
  FaSignOutAlt,
  FaSearch,
  FaMoon,
} from "react-icons/fa";
import { FaUsers } from "react-icons/fa6"; // For User List
import { MdContactMail } from "react-icons/md"; // For Enquiry
import { FaBuilding } from "react-icons/fa";
import { TiThMenu } from "react-icons/ti";
import { IoClose } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  const useData = localStorage.getItem("user");

  console.log("useData", useData);

  const handlelogout = () => {
    localStorage.removeItem("user");
    alert("Logout Successfully");
    window.location.assign("/");
  };

  const menuItems = [
    {
      icon: <FaHome className="icons-size" />,
      text: "Dashboard",
      path: "/dashboard",
    },
    {
      icon: <FaUsers className="icons-size" />,
      text: "User List",
      path: "/users",
    },
    {
      icon: <MdContactMail className="icons-size" />,
      text: "Enquiry",
      path: "/enquiry",
    },
    {
      icon: <FaBuilding className="icons-size" />,
      text: "Property",
      path: "/property",
    },
  ];

  return (
    <div className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      {/* Profile Section */}
      <div className="profile-section">
        {!isCollapsed && (
          <div className="profile-info">
            <h4 className="poppins-semibold" style={{ fontSize: "17px" }}>
              Real Estate
            </h4>
          </div>
        )}
        <div className="toggle-container">
          {/* <button
            className={`toggle-btn ${isCollapsed ? "collapsed" : ""}`}
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            ➤
          </button> */}

          {!isCollapsed ? (
            <button
              className={`toggle-btn ${isCollapsed ? "collapsed" : ""}`}
              onClick={() => setIsCollapsed(!isCollapsed)}
            >
              <IoClose />
            </button>
          ) : (
            <button
              className={`toggle-btn ${isCollapsed ? "collapsed" : ""}`}
              onClick={() => setIsCollapsed(!isCollapsed)}
            >
              <TiThMenu />
            </button>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="search-container">
        {!isCollapsed ? (
          <div className="search-box">
            <FaSearch className="icon" style={{ fontSize: "16px" }} />
            <input
              type="text"
              placeholder="Search..."
              className="poppins-regular"
              style={{ color: "white" }}
            />
          </div>
        ) : (
          ""
        )}
      </div>

      {/* Menu */}
      <nav className="menu">
        {menuItems.map((item, idx) => (
          <div
            key={idx}
            className="menu-item"
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            {!isCollapsed && (
              <span className="poppins-regular">{item.text}</span>
            )}
          </div>
        ))}
      </nav>

      <div className="bottom-section">
        <div className="menu-item" onClick={handlelogout}>
          <FaSignOutAlt style={{ fontSize: "20px" }} />
          {!isCollapsed && <span className="poppins-regular">Logout</span>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
