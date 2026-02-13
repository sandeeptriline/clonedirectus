import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Copy, ChevronDown, ChevronRight, Folder } from 'lucide-react';
import { Input } from '../ui/input';
import { projectInfo } from '../../data/mock';
import * as Icons from 'lucide-react';

const SecondarySidebar = ({ items = [], title = "Content", showFolders = false }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItems, setExpandedItems] = useState({});

  const filteredItems = items.filter(item =>
    item.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleExpand = (id) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getIcon = (iconName) => {
    const Icon = Icons[iconName];
    return Icon || Folder;
  };

  return (
    <div className="w-[220px] h-screen bg-[#F8F9FC] border-r border-gray-200 fixed left-[52px] top-0 flex flex-col z-40">
      {/* Project Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-[#172940] text-sm truncate">{projectInfo.name}</h2>
          <button className="p-1 hover:bg-gray-200 rounded transition-colors">
            <Copy className="w-3.5 h-3.5 text-gray-400" />
          </button>
        </div>
        <p className="text-xs text-[#6644FF] truncate">{projectInfo.description}</p>
      </div>

      {/* Search */}
      <div className="p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Global Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-12 h-8 bg-white border-gray-200 text-xs focus:ring-[#6644FF] focus:border-[#6644FF] rounded-md"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 bg-gray-100 px-1 rounded">Ctrl+K</span>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto px-2 pb-4">
        {filteredItems.map((item) => {
          if (item.divider) {
            return <div key={item.id} className="h-px bg-gray-200 my-2 mx-2" />;
          }
          
          const active = location.pathname.includes(item.id);
          const IconComponent = getIcon(item.icon);
          const hasChildren = item.hasChildren;
          const isExpanded = expandedItems[item.id];

          return (
            <div key={item.id}>
              <button
                onClick={() => {
                  if (hasChildren) {
                    toggleExpand(item.id);
                  } else {
                    navigate(item.path || `/content/${item.id}`);
                  }
                }}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md mb-0.5 text-left transition-all duration-150 ${
                  active
                    ? 'bg-[#EDE9FE] text-[#6644FF]'
                    : 'text-gray-700 hover:bg-gray-100'
                } ${item.indent ? 'ml-4' : ''}`}
              >
                {hasChildren && (
                  <ChevronRight className={`w-3 h-3 text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                )}
                <IconComponent 
                  className={`w-4 h-4 flex-shrink-0`} 
                  style={{ color: item.color || (active ? '#6644FF' : '#9CA3AF') }}
                  strokeWidth={1.5}
                />
                <span className="text-sm truncate flex-1">{item.name}</span>
                {item.itemCount > 0 && (
                  <span className="text-xs text-gray-400">{item.itemCount}</span>
                )}
              </button>
              {hasChildren && isExpanded && item.children && (
                <div className="ml-4">
                  {item.children.map(child => (
                    <button
                      key={child.id}
                      onClick={() => navigate(child.path || `/content/${child.id}`)}
                      className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <span className="text-sm truncate">{child.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default SecondarySidebar;
