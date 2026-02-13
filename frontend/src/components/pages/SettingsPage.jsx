import React, { useState } from 'react';
import { MoreVertical, ChevronRight, Search, Link2, Folder, Menu, Globe } from 'lucide-react';
import MainLayout from '../layout/MainLayout';
import { settingsNavItems, dataModelItems } from '../../data/mock';
import * as Icons from 'lucide-react';

const SettingsPage = () => {
  const [expandedItems, setExpandedItems] = useState({});

  const getIcon = (iconName) => {
    const Icon = Icons[iconName];
    return Icon || Icons.Settings;
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'alias': return Link2;
      case 'collection': return Folder;
      case 'singleton': return type === 'navigation' ? Menu : Globe;
      case 'table': return Icons.List;
      default: return Folder;
    }
  };

  const rightSidebarItems = [
    { id: 'export', label: 'Export Schema', icon: 'Download', expandable: false }
  ];

  return (
    <MainLayout
      secondarySidebarItems={settingsNavItems}
      showRightSidebar={true}
      rightSidebarItems={rightSidebarItems}
      headerProps={{
        title: 'Data Model',
        subtitle: 'Settings',
        breadcrumb: true,
        icon: 'Database',
        iconColor: '#6644FF',
        showSearch: true,
        searchPlaceholder: 'Search Collection...',
        showAddButton: true,
        rightContent: (
          <div className="flex items-center gap-2 text-sm">
            <button className="text-[#6644FF] hover:underline">Expand All</button>
            <span className="text-gray-400">/</span>
            <button className="text-gray-500 hover:text-gray-700">None</button>
          </div>
        )
      }}
    >
      {/* Data Model List */}
      <div className="space-y-0.5">
        {dataModelItems.map((item) => {
          const IconComponent = getIcon(item.icon);
          const TypeIcon = getTypeIcon(item.type);
          
          return (
            <div
              key={item.id}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white transition-colors cursor-pointer group ${
                item.indent ? 'ml-8' : ''
              }`}
            >
              {/* Drag Handle */}
              <Icons.GripVertical className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Type Icon */}
              <TypeIcon className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
              
              {/* Collection Icon */}
              <div 
                className="w-5 h-5 rounded flex items-center justify-center"
                style={{ backgroundColor: `${item.color}20` }}
              >
                <IconComponent 
                  className="w-3 h-3" 
                  style={{ color: item.color }}
                  strokeWidth={2}
                />
              </div>
              
              {/* Name */}
              <span className="text-sm font-medium text-[#6644FF] hover:underline flex-1">
                {item.name}
              </span>
              
              {/* Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.type !== 'alias' && (
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Icons.Pencil className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                )}
                <button className="p-1 hover:bg-gray-100 rounded">
                  <MoreVertical className="w-3.5 h-3.5 text-gray-400" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </MainLayout>
  );
};

export default SettingsPage;
