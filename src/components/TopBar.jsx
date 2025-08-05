import { useState } from "react";
import TabSection from "./TabSection";
import AddressBar from "./AddressBar";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { BiRefresh } from "react-icons/bi";
import { BsThreeDotsVertical, BsLockFill, BsStar } from "react-icons/bs";
import { FaArrowLeft, FaArrowRight, FaLock } from "react-icons/fa";
import { MdOutlineRefresh } from "react-icons/md";

const tabsData = [
  { id: "1", title: "New Tab" },
  { id: "2", title: "My App" },
];

const TopBar = ({ activeTab, setActiveTab }) => {
  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <div className="chrome-top-bar">
      <TabSection
        tabs={tabsData}
        activeTab={activeTab}
        onTabClick={handleTabClick}
      />
      <div className="top-bar-icons-row">
        <div className="nav-icons">
          <FaArrowLeft className="icon" />
          <FaArrowRight className="icon" />
          <MdOutlineRefresh className="icon refresh-icon" />
        </div>
        <AddressBar />
        <div className="utility-icons">
          <FaLock className="icon" />
          <BsStar className="icon" />
          <BsThreeDotsVertical className="icon" />
        </div>
      </div>
    </div>
  );
};

export default TopBar;
