import React from 'react';
import { ArrowRight, LayoutGrid, Search, Filter, Plus, Image as ImageIcon, Grid3X3 } from 'lucide-react';
import { Button } from '../ui/button';
import * as Icons from 'lucide-react';

const Header = ({ 
  title, 
  subtitle, 
  breadcrumb, 
  icon,
  iconColor,
  showSearch = false,
  searchPlaceholder = "Search...",
  showAddButton = false,
  addButtonLabel = "Add",
  showLayoutOptions = false,
  showImportExport = false,
  rightContent,
  itemCount
}) => {
  const IconComponent = icon ? Icons[icon] : null;

  return (
    <header className="h-[56px] bg-white border-b border-gray-200 flex items-center justify-between px-5 sticky top-0 z-30">
      {/* Left - Breadcrumb/Title */}
      <div className="flex items-center gap-3">
        {breadcrumb && (
          <div className="flex items-center gap-3">
            {IconComponent && (
              <div 
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: iconColor ? `${iconColor}15` : '#FEF3C7' }}
              >
                <IconComponent 
                  className="w-5 h-5" 
                  style={{ color: iconColor || '#F59E0B' }}
                  strokeWidth={1.5}
                />
              </div>
            )}
            <div>
              {subtitle && <p className="text-[10px] text-gray-500 uppercase tracking-wide">{subtitle}</p>}
              <h1 className="text-sm font-semibold text-[#172940]">{title}</h1>
            </div>
          </div>
        )}
      </div>

      {/* Center - Search (if enabled) */}
      {showSearch && (
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="w-full h-9 pl-9 pr-4 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#6644FF] focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Right - Actions */}
      <div className="flex items-center gap-2">
        {itemCount !== undefined && (
          <span className="text-sm text-gray-500 mr-2">{itemCount} Items</span>
        )}
        
        {showSearch && !showLayoutOptions && (
          <>
            <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Search className="w-4 h-4 text-gray-500" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4 text-gray-500" />
            </button>
          </>
        )}
        
        {showLayoutOptions && (
          <>
            <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Search className="w-4 h-4 text-gray-500" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4 text-gray-500" />
            </button>
          </>
        )}

        {showAddButton && (
          <Button
            className="h-8 px-3 bg-[#6644FF] hover:bg-[#5533EE] text-white text-xs font-medium rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
          </Button>
        )}

        {showLayoutOptions && (
          <>
            <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <ImageIcon className="w-4 h-4 text-gray-500" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg bg-gray-100">
              <Grid3X3 className="w-4 h-4 text-gray-700" />
            </button>
          </>
        )}

        {rightContent}

        {!showSearch && !showLayoutOptions && !rightContent && (
          <>
            <Button
              className="bg-[#6644FF] hover:bg-[#5533EE] text-white h-8 px-4 text-xs font-medium flex items-center gap-2 transition-colors rounded-lg"
            >
              Start Your Own Project
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
            <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <LayoutGrid className="w-4 h-4 text-gray-500" />
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
