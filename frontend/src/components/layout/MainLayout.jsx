import React from 'react';
import Sidebar from './Sidebar';
import SecondarySidebar from './SecondarySidebar';
import Header from './Header';
import AIChatButton from '../common/AIChatButton';
import BunnyHelper from '../common/BunnyHelper';

const MainLayout = ({ children, showSecondarySidebar = true, headerProps = {} }) => {
  return (
    <div className="min-h-screen bg-[#F8F9FC]">
      {/* Primary Sidebar */}
      <Sidebar />
      
      {/* Secondary Sidebar */}
      {showSecondarySidebar && <SecondarySidebar />}
      
      {/* Main Content */}
      <div className={`${showSecondarySidebar ? 'ml-[272px]' : 'ml-[52px]'} min-h-screen`}>
        <Header {...headerProps} />
        <main className="p-6">
          {children}
        </main>
      </div>

      {/* Floating Elements */}
      <BunnyHelper />
      <AIChatButton />
    </div>
  );
};

export default MainLayout;
