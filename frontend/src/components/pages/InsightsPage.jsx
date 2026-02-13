import React, { useState } from 'react';
import { MoreVertical, BarChart, Layout, Checkbox } from 'lucide-react';
import MainLayout from '../layout/MainLayout';
import { insightsDashboards, insightsNavItems } from '../../data/mock';
import * as Icons from 'lucide-react';

const InsightsPage = () => {
  const rightSidebarItems = [
    { id: 'import', label: 'Import', icon: 'Download', expandable: true }
  ];

  const getIcon = (iconName) => {
    const Icon = Icons[iconName];
    return Icon || BarChart;
  };

  return (
    <MainLayout
      secondarySidebarItems={insightsNavItems}
      showRightSidebar={true}
      rightSidebarItems={rightSidebarItems}
      headerProps={{
        title: 'Insights',
        subtitle: '',
        breadcrumb: true,
        icon: 'BarChart2',
        iconColor: '#EC4899',
        showLayoutOptions: true,
        showAddButton: true,
        showSearch: true,
        searchPlaceholder: 'Search...'
      }}
    >
      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-4 py-2.5 bg-gray-50 border-b border-gray-200">
          <div className="col-span-1 flex items-center">
            <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
          </div>
          <div className="col-span-5 flex items-center">
            <span className="text-xs font-medium text-gray-600">Name</span>
            <Icons.ArrowUpDown className="w-3 h-3 text-gray-400 ml-1" />
          </div>
          <div className="col-span-5 flex items-center">
            <span className="text-xs font-medium text-gray-600">Note</span>
          </div>
          <div className="col-span-1"></div>
        </div>

        {/* Table Body */}
        {insightsDashboards.map((dashboard) => {
          const IconComponent = getIcon(dashboard.icon);
          return (
            <div
              key={dashboard.id}
              className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer items-center"
            >
              <div className="col-span-1 flex items-center">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
              </div>
              <div className="col-span-5 flex items-center gap-3">
                <div className="w-8 h-8 bg-[#EDE9FE] rounded-lg flex items-center justify-center">
                  <IconComponent className="w-4 h-4 text-[#6644FF]" />
                </div>
                <span className="font-medium text-[#6644FF] text-sm hover:underline">{dashboard.name}</span>
              </div>
              <div className="col-span-5 text-sm text-gray-600 truncate">
                {dashboard.note}
              </div>
              <div className="col-span-1 flex justify-end">
                <button className="p-1 hover:bg-gray-200 rounded">
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </MainLayout>
  );
};

export default InsightsPage;
