import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Folder,
  Image,
  Search,
  BarChart2,
  Users,
  Puzzle,
  Settings,
  Bell,
  User,
  Rabbit,
  FileText
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { sidebarNavItems, bottomNavItems } from '../../data/mock';

const iconMap = {
  Folder,
  Image,
  Search,
  BarChart2,
  Users,
  Puzzle,
  Settings,
  Bell,
  User,
  Rabbit,
  FileText
};

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <TooltipProvider delayDuration={100}>
      <div className="flex flex-col h-screen w-[52px] bg-[#6644FF] fixed left-0 top-0 z-50 shadow-lg">
        {/* Logo */}
        <div 
          onClick={() => navigate('/content/welcome')}
          className="flex items-center justify-center h-[52px] cursor-pointer hover:bg-white/10 transition-colors"
        >
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
            <Rabbit className="w-5 h-5 text-[#6644FF]" />
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 flex flex-col items-center pt-2 space-y-1">
          {sidebarNavItems.map((item) => {
            const IconComponent = iconMap[item.icon];
            const active = isActive(item.path);
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => navigate(item.path)}
                    className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-200 ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {IconComponent && <IconComponent className="w-5 h-5" strokeWidth={1.5} />}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" className="bg-[#2D3748] text-white border-0 text-xs">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </nav>

        {/* Bottom Navigation */}
        <div className="flex flex-col items-center pb-3 space-y-1">
          {bottomNavItems.map((item) => {
            const IconComponent = iconMap[item.icon];
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => navigate(item.path)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200"
                  >
                    {IconComponent && <IconComponent className="w-5 h-5" strokeWidth={1.5} />}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" className="bg-[#2D3748] text-white border-0 text-xs">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    </TooltipProvider>
  );
};

export default Sidebar;
