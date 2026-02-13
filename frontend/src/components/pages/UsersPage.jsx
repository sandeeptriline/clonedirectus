import React, { useState } from 'react';
import {
  Plus,
  Search,
  MoreHorizontal,
  User,
  Shield,
  Mail,
  ChevronDown
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import MainLayout from '../layout/MainLayout';
import { usersList } from '../../data/mock';

const UsersPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = usersList.filter(user =>
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    `${user.first_name} ${user.last_name}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (firstName, lastName) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  const getRoleColor = (role) => {
    switch (role.toLowerCase()) {
      case 'administrator':
        return 'bg-purple-100 text-purple-700';
      case 'editor':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <MainLayout
      headerProps={{
        title: 'Users',
        subtitle: 'User Management',
        breadcrumb: true
      }}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 w-64 h-9 bg-white border-gray-200"
            />
          </div>
          <Button variant="outline" className="h-9">
            All Roles
            <ChevronDown className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <Button className="h-9 bg-[#6644FF] hover:bg-[#5533EE] text-white">
          <Plus className="w-4 h-4 mr-2" />
          Create User
        </Button>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-3 gap-4">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:border-[#6644FF]/30 hover:shadow-sm transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <Avatar className="w-12 h-12">
                <AvatarFallback className="bg-[#EDE9FE] text-[#6644FF] font-medium">
                  {getInitials(user.first_name, user.last_name)}
                </AvatarFallback>
              </Avatar>
              <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreHorizontal className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            <h3 className="font-semibold text-[#172940] mb-1">
              {user.first_name} {user.last_name}
            </h3>
            <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
              <Mail className="w-3.5 h-3.5" />
              <span>{user.email}</span>
            </div>

            <div className="flex items-center justify-between">
              <Badge className={`${getRoleColor(user.role)} hover:${getRoleColor(user.role)} text-xs`}>
                <Shield className="w-3 h-3 mr-1" />
                {user.role}
              </Badge>
              <span className={`text-xs font-medium ${
                user.status === 'active' ? 'text-green-600' : 'text-gray-400'
              }`}>
                • {user.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </MainLayout>
  );
};

export default UsersPage;
