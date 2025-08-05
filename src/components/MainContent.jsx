import { IoSearchOutline } from "react-icons/io5";
import {  FaCamera } from "react-icons/fa";

const MainContent = ({ activeTab }) => {
  return (
    <div className="main-content">
      {activeTab === '1' && (
        <div className="google-page-content">
          <img
            src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
            alt="Google Logo"
            className="google-logo"
          />
          <div className="search-bar-container">
            <IoSearchOutline className="search-icon" />
            <input type="text" className="search-input" placeholder="Search Google or type a URL" />
            <FaCamera className="search-icon" />
          </div>
          
        
        </div>
      )}

      {activeTab === '2' && (
        <div className="placeholder">
          <h1>Welcome to My App!</h1>
          <p>This is the content for the second tab.</p>
        </div>
      )}
    </div>
  );
};

export default MainContent;