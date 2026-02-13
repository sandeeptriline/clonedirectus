import React, { useState } from 'react';
import {
  Upload,
  Grid3X3,
  List,
  Search,
  MoreHorizontal,
  Image,
  FileText,
  File,
  Folder,
  ChevronRight
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import MainLayout from '../layout/MainLayout';
import { files } from '../../data/mock';

const getFileIcon = (type) => {
  if (type.startsWith('image/')) return Image;
  if (type === 'application/pdf') return FileText;
  return File;
};

const FilesPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFiles = files.filter(file =>
    file.filename.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout
      headerProps={{
        title: 'File Library',
        subtitle: 'Assets',
        breadcrumb: true
      }}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 w-64 h-9 bg-white border-gray-200"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
              }`}
            >
              <List className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${
                viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
              }`}
            >
              <Grid3X3 className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          <Button className="h-9 bg-[#6644FF] hover:bg-[#5533EE] text-white">
            <Upload className="w-4 h-4 mr-2" />
            Upload Files
          </Button>
        </div>
      </div>

      {/* Folders Section */}
      <div className="mb-8">
        <h3 className="text-sm font-medium text-gray-500 mb-3">Folders</h3>
        <div className="grid grid-cols-4 gap-4">
          {['images', 'brand', 'documents', 'uploads'].map((folder) => (
            <button
              key={folder}
              className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:border-[#6644FF]/30 hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                <Folder className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <span className="font-medium text-[#172940] capitalize">{folder}</span>
              <ChevronRight className="w-4 h-4 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>

      {/* Files Grid */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-3">Recent Files</h3>
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-4 gap-4">
            {filteredFiles.map((file) => {
              const IconComponent = getFileIcon(file.type);
              return (
                <div
                  key={file.id}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-[#6644FF]/30 hover:shadow-sm transition-all cursor-pointer group"
                >
                  <div className="h-32 bg-gray-100 flex items-center justify-center">
                    <IconComponent className="w-12 h-12 text-gray-400" />
                  </div>
                  <div className="p-3">
                    <p className="font-medium text-[#172940] text-sm truncate">{file.filename}</p>
                    <p className="text-xs text-gray-500 mt-1">{file.size}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            {filteredFiles.map((file) => {
              const IconComponent = getFileIcon(file.type);
              return (
                <div
                  key={file.id}
                  className="flex items-center gap-4 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#172940] text-sm">{file.filename}</p>
                    <p className="text-xs text-gray-500">{file.type}</p>
                  </div>
                  <span className="text-sm text-gray-500">{file.size}</span>
                  <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default FilesPage;
