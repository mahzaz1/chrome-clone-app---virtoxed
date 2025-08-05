import TopBar from './TopBar';
import MainContent from './MainContent';
import WindowControls from './WindowControls';
import { useState } from 'react';

const BrowserWindow = () => {
   const [activeTab, setActiveTab] = useState('1');
  return (
    <div className="browser-window-container">
     
      <TopBar activeTab={activeTab} setActiveTab={setActiveTab} />
      <MainContent activeTab={activeTab}/>
    </div>
  );
};

export default BrowserWindow;