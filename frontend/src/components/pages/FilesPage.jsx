import React, { useState } from 'react';
import { Folder, File, Clock, ChevronDown, Plus, Image as ImageIcon } from 'lucide-react';
import MainLayout from '../layout/MainLayout';
import { fileFolders, fileNavItems, files } from '../../data/mock';

const FilesPage = () => {
  const [expandedFolders, setExpandedFolders] = useState({ library: true });

  const sidebarItems = [
    { id: 'file_library', name: 'File Library', icon: 'Image', hasChildren: true, color: '#6644FF' },
    ...fileFolders.map(f => ({ ...f, indent: true })),
    { id: 'divider1', divider: true },
    ...fileNavItems.map(f => ({ ...f, icon: f.id === 'recent_files' ? 'Clock' : 'File' }))
  ];

  const rightSidebarItems = [
    { id: 'layout', label: 'Layout Options', icon: 'LayoutGrid', expandable: true },
    { id: 'import_export', label: 'Import / Export', icon: 'Download', expandable: true }
  ];

  return (
    <MainLayout
      secondarySidebarItems={sidebarItems}
      showRightSidebar={true}
      rightSidebarItems={rightSidebarItems}
      headerProps={{
        title: 'File Library',
        subtitle: '',
        breadcrumb: true,
        icon: 'Image',
        iconColor: '#6644FF',
        showLayoutOptions: true,
        showAddButton: true,
        showSearch: false
      }}
    >
      {/* Empty State */}
      <div className="flex flex-col items-center justify-center py-24">
        <div className="w-24 h-24 bg-[#EDE9FE] rounded-2xl flex items-center justify-center mb-6">
          <File className="w-12 h-12 text-[#6644FF]/50" strokeWidth={1} />
        </div>
        <h3 className="text-xl font-semibold text-[#172940] mb-2">No Files</h3>
        <p className="text-gray-500 mb-6">There are no files here.</p>
        <button className="px-6 py-2.5 bg-[#6644FF] text-white rounded-lg hover:bg-[#5533EE] transition-colors font-medium">
          Add File
        </button>
      </div>
    </MainLayout>
  );
};

export default FilesPage;
