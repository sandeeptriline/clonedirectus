import React, { useState } from 'react';
import { Shield, Key, MoreVertical } from 'lucide-react';
import MainLayout from '../layout/MainLayout';
import { userRoles, usersList } from '../../data/mock';

const UsersPage = () => {
  const [selectedRole, setSelectedRole] = useState('all');

  const filteredUsers = selectedRole === 'all' 
    ? usersList 
    : usersList.filter(u => u.role.toLowerCase().includes(selectedRole.replace('_', ' ')));

  const rightSidebarItems = [
    { id: 'layout', label: 'Layout Options', icon: 'LayoutGrid', expandable: true },
    { id: 'import_export', label: 'Import / Export', icon: 'Download', expandable: true }
  ];

  const getAvatarContent = (user) => {
    if (user.avatar === 'frontend-bot') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
          FRONTEND<br/>BOT
        </div>
      );
    }
    if (user.avatar === 'webmaster') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
          <span className="text-white text-2xl">W</span>
        </div>
      );
    }
    if (user.avatar === 'html-icon') {
      return (
        <div className="w-full h-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold">
          HTML
        </div>
      );
    }
    if (user.avatar === 'cat') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
          <span className="text-3xl">🐱</span>
        </div>
      );
    }
    return (
      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
        <Shield className="w-8 h-8 text-gray-400" />
      </div>
    );
  };

  return (
    <MainLayout
      secondarySidebarItems={userRoles}
      showRightSidebar={true}
      rightSidebarItems={rightSidebarItems}
      headerProps={{
        title: 'User Directory',
        subtitle: '',
        breadcrumb: true,
        icon: 'Users',
        iconColor: '#6644FF',
        itemCount: filteredUsers.length,
        showLayoutOptions: true,
        showAddButton: true,
        rightContent: (
          <button className="h-8 px-3 flex items-center gap-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
            <Key className="w-4 h-4" />
            Password
          </button>
        )
      }}
    >
      {/* Select All */}
      <div className="flex items-center gap-2 mb-4">
        <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
        <span className="text-sm text-gray-600">Select All</span>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-5 gap-4">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#6644FF]/30 hover:shadow-md transition-all cursor-pointer group"
          >
            {/* Avatar */}
            <div className="h-32 overflow-hidden">
              {getAvatarContent(user)}
            </div>

            {/* Info */}
            <div className="p-3">
              <h3 className="font-semibold text-[#172940] text-sm truncate">
                {user.first_name} {user.last_name}
              </h3>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
          </div>
        ))}
      </div>
    </MainLayout>
  );
};

export default UsersPage;
