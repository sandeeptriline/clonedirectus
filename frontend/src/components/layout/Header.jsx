import React from 'react';
import { Rabbit, ArrowRight, LayoutGrid } from 'lucide-react';
import { Button } from '../ui/button';

const Header = ({ title, subtitle, breadcrumb }) => {
  return (
    <header className="h-[60px] bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30">
      {/* Left - Breadcrumb/Title */}
      <div className="flex items-center gap-3">
        {breadcrumb && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
              <span className="text-lg">👋</span>
            </div>
            <div>
              <p className="text-xs text-gray-500">{subtitle || 'Get Started'}</p>
              <h1 className="text-sm font-semibold text-[#172940]">{title}</h1>
            </div>
          </div>
        )}
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-3">
        <Button
          className="bg-[#6644FF] hover:bg-[#5533EE] text-white h-9 px-4 text-sm font-medium flex items-center gap-2 transition-colors"
        >
          Start Your Own Project
          <ArrowRight className="w-4 h-4" />
        </Button>
        <button className="w-9 h-9 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <LayoutGrid className="w-4 h-4 text-gray-500" />
        </button>
      </div>
    </header>
  );
};

export default Header;
