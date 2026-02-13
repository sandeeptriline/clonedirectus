import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Copy, ChevronRight, Rabbit } from 'lucide-react';
import { Input } from '../ui/input';
import { projectInfo, contentNavItems } from '../../data/mock';

const SecondarySidebar = ({ items = contentNavItems, title = "Content" }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = items.filter(item =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-[220px] h-screen bg-[#F8F9FC] border-r border-gray-200 fixed left-[52px] top-0 flex flex-col z-40">
      {/* Project Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-[#172940] text-sm truncate">{projectInfo.name}</h2>
          <button className="p-1 hover:bg-gray-200 rounded transition-colors">
            <Copy className="w-3.5 h-3.5 text-gray-500" />
          </button>
        </div>
        <p className="text-xs text-[#6644FF] truncate mt-0.5">{projectInfo.description}</p>
      </div>

      {/* Search */}
      <div className="p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Global Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-12 h-9 bg-white border-gray-200 text-sm focus:ring-[#6644FF] focus:border-[#6644FF]"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">Ctrl+K</span>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto px-2">
        {filteredItems.map((item) => {
          const active = location.pathname === item.path || item.active;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path || '/content/welcome')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg mb-1 text-left transition-all duration-200 ${
                active
                  ? 'bg-[#EDE9FE] text-[#6644FF]'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Rabbit className={`w-4 h-4 ${active ? 'text-[#6644FF]' : 'text-gray-400'}`} />
              <span className="text-sm font-medium truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default SecondarySidebar;
