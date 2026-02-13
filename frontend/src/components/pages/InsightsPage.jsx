import React from 'react';
import {
  Plus,
  BarChart2,
  PieChart,
  TrendingUp,
  Users,
  FileText,
  Activity
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import MainLayout from '../layout/MainLayout';

const InsightsPage = () => {
  const stats = [
    { label: 'Total Items', value: '1,234', icon: FileText, change: '+12%', color: 'text-blue-600' },
    { label: 'Active Users', value: '56', icon: Users, change: '+8%', color: 'text-green-600' },
    { label: 'API Requests', value: '45.2K', icon: Activity, change: '+23%', color: 'text-purple-600' },
    { label: 'Storage Used', value: '2.4 GB', icon: BarChart2, change: '+5%', color: 'text-orange-600' }
  ];

  return (
    <MainLayout
      headerProps={{
        title: 'Insights',
        subtitle: 'Analytics & Reports',
        breadcrumb: true
      }}
    >
      {/* Header Actions */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-[#172940]">Dashboard Overview</h2>
        <Button className="h-9 bg-[#6644FF] hover:bg-[#5533EE] text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Panel
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index} className="bg-white">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-[#172940]">{stat.value}</p>
                    <p className={`text-sm font-medium ${stat.color} mt-1`}>{stat.change}</p>
                  </div>
                  <div className="w-10 h-10 bg-[#EDE9FE] rounded-lg flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-[#6644FF]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-2 gap-6">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#172940] flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#6644FF]" />
              Activity Over Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 bg-gradient-to-t from-[#EDE9FE]/50 to-transparent rounded-lg flex items-end justify-around px-4 pb-4">
              {[40, 65, 45, 80, 55, 70, 90, 60, 75, 50, 85, 95].map((height, index) => (
                <div
                  key={index}
                  className="w-6 bg-[#6644FF] rounded-t-sm transition-all hover:bg-[#5533EE]"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-[#172940] flex items-center gap-2">
              <PieChart className="w-4 h-4 text-[#6644FF]" />
              Content Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#EDE9FE" strokeWidth="20" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#6644FF"
                    strokeWidth="20"
                    strokeDasharray="188.5 251.3"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#8B5CF6"
                    strokeWidth="20"
                    strokeDasharray="62.8 251.3"
                    strokeDashoffset="-188.5"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold text-[#172940]">75%</span>
                </div>
              </div>
              <div className="ml-8 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#6644FF] rounded-sm" />
                  <span className="text-sm text-gray-600">Articles (75%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#8B5CF6] rounded-sm" />
                  <span className="text-sm text-gray-600">Media (25%)</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default InsightsPage;
