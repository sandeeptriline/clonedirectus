import React, { useState } from 'react';
import {
  User,
  Key,
  Bell,
  Palette,
  Database,
  Shield,
  Globe,
  Code,
  ChevronRight,
  Save
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import MainLayout from '../layout/MainLayout';

const settingsMenu = [
  { id: 'project', icon: Database, label: 'Project Settings' },
  { id: 'security', icon: Shield, label: 'Security' },
  { id: 'roles', icon: Key, label: 'Roles & Permissions' },
  { id: 'webhooks', icon: Globe, label: 'Webhooks' },
  { id: 'extensions', icon: Code, label: 'Extensions' }
];

const SettingsPage = () => {
  const [activeSection, setActiveSection] = useState('project');
  const [projectName, setProjectName] = useState('Directus Sandbox');
  const [projectUrl, setProjectUrl] = useState('https://sandbox.directus.io');
  const [darkMode, setDarkMode] = useState(false);

  return (
    <MainLayout
      showSecondarySidebar={false}
      headerProps={{
        title: 'Settings',
        subtitle: 'Configuration',
        breadcrumb: true
      }}
    >
      <div className="flex gap-6">
        {/* Settings Menu */}
        <div className="w-64 flex-shrink-0">
          <nav className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            {settingsMenu.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                    isActive
                      ? 'bg-[#EDE9FE] text-[#6644FF] border-l-2 border-[#6644FF]'
                      : 'text-gray-600 hover:bg-gray-50 border-l-2 border-transparent'
                  }`}
                >
                  <IconComponent className={`w-4 h-4 ${isActive ? 'text-[#6644FF]' : 'text-gray-400'}`} />
                  <span className="text-sm font-medium">{item.label}</span>
                  <ChevronRight className={`w-4 h-4 ml-auto ${isActive ? 'text-[#6644FF]' : 'text-gray-400'}`} />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-[#172940] mb-6">Project Settings</h2>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="projectName">Project Name</Label>
                <Input
                  id="projectName"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="max-w-md"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectUrl">Project URL</Label>
                <Input
                  id="projectUrl"
                  value={projectUrl}
                  onChange={(e) => setProjectUrl(e.target.value)}
                  className="max-w-md"
                />
              </div>

              <div className="flex items-center justify-between max-w-md p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-[#172940]">Dark Mode</p>
                  <p className="text-sm text-gray-500">Enable dark theme for the admin panel</p>
                </div>
                <Switch
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                />
              </div>

              <div className="pt-4 border-t border-gray-200">
                <Button className="bg-[#6644FF] hover:bg-[#5533EE] text-white">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default SettingsPage;
