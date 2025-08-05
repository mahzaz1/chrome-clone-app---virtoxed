import { FaChrome } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

const Tab = ({ title, isActive, onClick }) => {
  const tabClasses = `tab ${isActive ? "active-tab" : ""}`;
  return (
    <div className="single-tab">
      <div className={tabClasses} onClick={onClick}>
        <span className="tab-title">
          {" "}
          <FaChrome />
          {title}
        </span>
        <RxCross2 size={12} color="#000" />
      </div>
      {!isActive && title !== "New Tab" && (
        <span className="seperator-bar">|</span>
      )}
  
    </div>
  );
};

export default Tab;
