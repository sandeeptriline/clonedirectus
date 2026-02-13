import React, { useState } from 'react';
import { MoreVertical, Plus, Link2, ChevronDown } from 'lucide-react';
import MainLayout from '../layout/MainLayout';
import { collections, placesItems } from '../../data/mock';
import * as Icons from 'lucide-react';

const ContentPage = ({ collectionId = 'places' }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  
  const collection = collections.find(c => c.id === collectionId) || collections[0];
  const items = placesItems;

  const getIcon = (iconName) => {
    const Icon = Icons[iconName];
    return Icon || Icons.Folder;
  };

  const rightSidebarItems = [
    { id: 'layout', label: 'Layout Options', icon: 'LayoutGrid', expandable: true },
    { id: 'archive', label: 'Archive', icon: 'Archive', expandable: true },
    { id: 'auto_refresh', label: 'Auto Refresh', icon: 'RefreshCw', expandable: true },
    { id: 'import_export', label: 'Import / Export', icon: 'Download', expandable: true }
  ];

  return (
    <MainLayout
      secondarySidebarItems={collections}
      showRightSidebar={true}
      rightSidebarItems={rightSidebarItems}
      headerProps={{
        title: collection.name,
        subtitle: 'Content',
        breadcrumb: true,
        icon: collection.icon,
        iconColor: collection.color,
        itemCount: items.length,
        showLayoutOptions: true,
        showAddButton: true
      }}
    >
      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-4 py-2.5 bg-gray-50 border-b border-gray-200">
          <div className="col-span-1 flex items-center">
            <button className="p-1 hover:bg-gray-200 rounded">
              <Icons.GripVertical className="w-4 h-4 text-gray-400" />
            </button>
          </div>
          <div className="col-span-5 flex items-center gap-2">
            <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
            <span className="text-xs font-medium text-gray-600 uppercase">Place Icon</span>
          </div>
          <div className="col-span-5 flex items-center">
            <span className="text-xs font-medium text-gray-600 uppercase">Status</span>
          </div>
          <div className="col-span-1 flex items-center justify-end">
            <button className="p-1 hover:bg-gray-200 rounded">
              <Plus className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Table Body */}
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-12 gap-4 px-4 py-2.5 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer items-center"
          >
            <div className="col-span-1 flex items-center">
              <button className="p-1 hover:bg-gray-200 rounded">
                <Icons.GripVertical className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="col-span-5 flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
              <div className="flex items-center gap-1">
                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                  <Link2 className="w-3 h-3 text-gray-500" />
                </div>
                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                  <Link2 className="w-3 h-3 text-gray-500" />
                </div>
              </div>
            </div>
            <div className="col-span-5 flex items-center">
              <div className="w-2.5 h-2.5 rounded-full bg-[#6644FF]" />
            </div>
            <div className="col-span-1 flex items-center justify-end">
              <button className="p-1 hover:bg-gray-200 rounded">
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="py-16 text-center text-gray-500">
            <Icons.Inbox className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="font-medium">No Items</p>
            <p className="text-sm text-gray-400">There are no items here.</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default ContentPage;
