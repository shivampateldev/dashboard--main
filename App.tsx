import React, { useState, useEffect, createContext, useContext } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import ExecAnalytics from './views/ExecAnalytics';
import Growth from './views/Growth';
import Goals from './views/Goals';
import Achievements from './views/Achievements';
import Career from './views/Career';
import { UserRole } from './types';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => {}
});

export const useTheme = () => useContext(ThemeContext);

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.MEMBER);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('ascendra-theme');
    return (savedTheme as Theme) || 'light';
  });

  useEffect(() => {
    localStorage.setItem('ascendra-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <ExecAnalytics />;
      case 'growth':
        return <Growth />;
      case 'goals':
        return <Goals />;
      case 'achievements':
        return <Achievements />;
      case 'career':
        return <Career />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="flex bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors duration-200">
        <Sidebar
          currentRole={currentRole}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />

        <main className="flex-1 lg:ml-64 min-h-screen">
          <Header
            role={currentRole}
            setRole={setCurrentRole}
            onMenuClick={() => setSidebarOpen(true)}
          />

          <div className="max-w-[1400px] mx-auto">
            {renderView()}
          </div>
        </main>
      </div>
    </ThemeContext.Provider>
  );
};

export default App;