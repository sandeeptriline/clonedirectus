import React from 'react';
import Sidebar from './Sidebar';
import SecondarySidebar from './SecondarySidebar';
import Header from './Header';
import RightSidebar from './RightSidebar';
import AIChatButton from '../common/AIChatButton';
import BunnyHelper from '../common/BunnyHelper';

const MainLayout = ({ 
  children, 
  showSecondarySidebar = true, 
  secondarySidebarItems = [],
  showRightSidebar = false,
  rightSidebarItems = [],
  headerProps = {} 
}) => {
  return (
    <div className="min-h-screen bg-[#F8F9FC]">
      {/* Primary Sidebar */}
      <Sidebar />
      
      {/* Secondary Sidebar */}
      {showSecondarySidebar && <SecondarySidebar items={secondarySidebarItems} />}
      
      {/* Main Content */}
      <div className={`${
        showSecondarySidebar ? 'ml-[272px]' : 'ml-[52px]'
      } ${
        showRightSidebar ? 'mr-[220px]' : ''
      } min-h-screen`}>
        <Header {...headerProps} />
        <main className="p-5">
          {children}
        </main>
      </div>

      {/* Right Sidebar */}
      {showRightSidebar && <RightSidebar items={rightSidebarItems} />}

      {/* Floating Elements */}
      <BunnyHelper />
      <AIChatButton />
    </div>
  );
};

export default MainLayout;
