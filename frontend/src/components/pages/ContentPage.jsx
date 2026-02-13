import React, { useState } from 'react';
import { Plus, Grid3X3, List, Search, MoreHorizontal, FileText, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import MainLayout from '../layout/MainLayout';
import { collections, articles } from '../../data/mock';

const ContentPage = () => {
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState('articles');

  const currentCollection = collections.find(c => c.id === selectedCollection);
  const currentItems = articles; // Using articles as sample data

  const filteredItems = currentItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout
      headerProps={{
        title: currentCollection?.name || 'Content',
        subtitle: 'Collection',
        breadcrumb: true
      }}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search items..."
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
            <Plus className="w-4 h-4 mr-2" />
            Create Item
          </Button>
        </div>
      </div>

      {/* Content List */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-600">
          <div className="col-span-5">Title</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Author</div>
          <div className="col-span-2">Date Created</div>
          <div className="col-span-1"></div>
        </div>

        {/* Table Body */}
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer items-center"
          >
            <div className="col-span-5 flex items-center gap-3">
              <div className="w-8 h-8 bg-[#EDE9FE] rounded-lg flex items-center justify-center">
                <FileText className="w-4 h-4 text-[#6644FF]" />
              </div>
              <span className="font-medium text-[#172940] text-sm">{item.title}</span>
            </div>
            <div className="col-span-2">
              <Badge
                className={`text-xs ${
                  item.status === 'published'
                    ? 'bg-green-100 text-green-700 hover:bg-green-100'
                    : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100'
                }`}
              >
                {item.status}
              </Badge>
            </div>
            <div className="col-span-2 text-sm text-gray-600">{item.author}</div>
            <div className="col-span-2 text-sm text-gray-500">
              {new Date(item.date_created).toLocaleDateString()}
            </div>
            <div className="col-span-1 flex justify-end">
              <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreHorizontal className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p>No items found</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default ContentPage;
