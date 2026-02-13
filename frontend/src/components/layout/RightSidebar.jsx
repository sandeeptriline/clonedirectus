import React from 'react';
import { ChevronRight, LayoutGrid, Upload, Download, Archive, RefreshCw } from 'lucide-react';
import * as Icons from 'lucide-react';

const RightSidebar = ({ items = [] }) => {
  const defaultItems = [
    { id: 'layout', label: 'Layout Options', icon: 'LayoutGrid', expandable: true },
    { id: 'archive', label: 'Archive', icon: 'Archive', expandable: true },
    { id: 'auto_refresh', label: 'Auto Refresh', icon: 'RefreshCw', expandable: true },
    { id: 'import_export', label: 'Import / Export', icon: 'Download', expandable: true }
  ];

  const displayItems = items.length > 0 ? items : defaultItems;

  const getIcon = (iconName) => {
    const Icon = Icons[iconName];
    return Icon || LayoutGrid;
  };

  return (
    <div className="w-[220px] h-screen bg-white border-l border-gray-200 fixed right-0 top-0 pt-14 z-30">
      <div className="p-2">
        {displayItems.map((item) => {
          const IconComponent = getIcon(item.icon);
          return (
            <button
              key={item.id}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-gray-700 hover:bg-gray-50 transition-colors group"
            >
              <div className="flex items-center gap-2">
                <IconComponent className="w-4 h-4 text-[#6644FF]" strokeWidth={1.5} />
                <span className="text-sm">{item.label}</span>
              </div>
              {item.expandable && (
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
              )}
            </button>
          );
        })}      </div>
    </div>
  );
};

export default RightSidebar;
