import Tab from './Tab';
import WindowControls from './WindowControls';

const TabSection = ({ tabs, activeTab, onTabClick }) => {
  return (
    <div className="tab-section">
      {tabs.map(tab => (
        <Tab
          key={tab.id}
          title={tab.title}
          isActive={tab.id === activeTab}
          onClick={() => onTabClick(tab.id)}
        />
      ))}
     <WindowControls />
    </div>
  );
};

export default TabSection;