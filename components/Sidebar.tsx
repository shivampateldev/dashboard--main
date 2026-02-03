import React from 'react';
import { X, LayoutDashboard, TrendingUp, Target, Briefcase, Award, BarChart3 } from 'lucide-react';
import { UserRole } from '../types';
import { NAVIGATION_ITEMS } from '../constants';

interface SidebarProps {
  currentRole: UserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={20} />,
  TrendingUp: <TrendingUp size={20} />,
  Target: <Target size={20} />,
  Briefcase: <Briefcase size={20} />,
  Award: <Award size={20} />,
  BarChart3: <BarChart3 size={20} />
};

const Sidebar: React.FC<SidebarProps> = ({
  currentRole,
  activeTab,
  setActiveTab,
  isOpen,
  setIsOpen
}) => {
  const filteredNavItems = NAVIGATION_ITEMS.filter(item =>
    item.roles.includes(currentRole)
  );

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-all duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div>
              <h1 className="text-xl font-bold text-blue-700 dark:text-blue-400 tracking-tight">ASCENDRA</h1>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 font-medium">IEEE Member Platform</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Close menu"
            >
              <X size={18} className="text-gray-600 dark:text-gray-300" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-3">
            <div className="space-y-1">
              {filteredNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-blue-600 dark:bg-blue-600 text-white shadow-sm'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <span className={`${activeTab === item.id ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                    {iconMap[item.icon]}
                  </span>
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-3 border-t border-gray-200 dark:border-gray-700">
            <div className="bg-gradient-to-br from-blue-50 to-violet-50 dark:from-blue-900/20 dark:to-violet-900/20 rounded-lg p-4 border border-blue-100 dark:border-blue-800">
              <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 mb-1">Need Help?</p>
              <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed mb-2">
                Access guides and support resources
              </p>
              <button className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
                View Documentation →
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;