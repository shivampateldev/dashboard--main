import React, { useState } from 'react';
import GISCard from '../components/GISCard';
import SkillRadar from '../components/SkillRadar';
import { Activity, BookOpen, Code, Users, Calendar, ArrowRight, Download, Edit3, Check } from 'lucide-react';
import metadata from '../metadata.json';

const Dashboard: React.FC = () => {
  const user = metadata.user;
  const gisBreakdown = metadata.gisBreakdown;
  const [showReflectionInput, setShowReflectionInput] = useState(false);
  const [reflectionText, setReflectionText] = useState('');
  const [reflectionSaved, setReflectionSaved] = useState(false);

  const recentActivities = [
    { id: 1, title: 'Completed ML Course Module 5', type: 'academic', date: '2 hours ago', icon: BookOpen },
    { id: 2, title: 'Contributed to IoT Workshop', type: 'contribution', date: '1 day ago', icon: Users },
    { id: 3, title: 'Updated Resume with New Project', type: 'career', date: '2 days ago', icon: Activity },
    { id: 4, title: 'Achieved 10-Week Streak', type: 'milestone', date: '3 days ago', icon: Calendar }
  ];

  const upcomingMilestones = [
    { id: 1, title: 'Complete Python Advanced Course', progress: 85, dueDate: 'Feb 15' },
    { id: 2, title: 'Publish Research Paper', progress: 60, dueDate: 'Mar 01' },
    { id: 3, title: 'Lead Technical Workshop', progress: 40, dueDate: 'Mar 20' }
  ];

  const contributionsSummary = [
    { label: 'Projects', count: 8, change: '+2 this month' },
    { label: 'Events', count: 12, change: '+3 this month' },
    { label: 'Workshops', count: 5, change: '+1 this month' },
    { label: 'Publications', count: 3, change: 'No change' }
  ];

  const motivationalQuotes = [
    "Progress is progress, no matter how small.",
    "Every expert was once a beginner.",
    "The only way to do great work is to love what you do.",
    "Success is the sum of small efforts repeated day in and day out."
  ];

  const todayQuote = motivationalQuotes[new Date().getDate() % motivationalQuotes.length];

  const handleSaveReflection = () => {
    if (reflectionText.trim()) {
      setReflectionSaved(true);
      setTimeout(() => {
        setShowReflectionInput(false);
        setReflectionSaved(false);
        setReflectionText('');
      }, 1500);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Welcome back, {user.name.split(' ')[0]}!
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Here's your growth overview for today. Keep up the excellent work.
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <GISCard
            gisScore={user.gisScore}
            weeklyStreak={user.weeklyStreak}
            dailyStreak={user.dailyStreak}
            milestonesCount={upcomingMilestones.length}
            showTrend={true}
            trendDirection="up"
          />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">GIS Breakdown</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Academic</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{gisBreakdown.academic}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                <div className="bg-blue-600 h-1.5 rounded-full transition-all" style={{ width: `${(gisBreakdown.academic / 250) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Technical</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{gisBreakdown.technical}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                <div className="bg-violet-600 h-1.5 rounded-full transition-all" style={{ width: `${(gisBreakdown.technical / 250) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Leadership</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{gisBreakdown.leadership}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                <div className="bg-emerald-600 h-1.5 rounded-full transition-all" style={{ width: `${(gisBreakdown.leadership / 250) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Contribution</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{gisBreakdown.contribution}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                <div className="bg-amber-600 h-1.5 rounded-full transition-all" style={{ width: `${(gisBreakdown.contribution / 250) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Milestones & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Upcoming Milestones</h3>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {upcomingMilestones.map(milestone => (
              <div key={milestone.id} className="border-l-2 border-blue-600 dark:border-blue-500 pl-4 py-1">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">{milestone.title}</h4>
                  <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap ml-2">{milestone.dueDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full transition-all" 
                      style={{ width: `${milestone.progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{milestone.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Recent Activity</h3>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentActivities.map(activity => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                    <Icon size={16} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{activity.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{activity.date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Skill Gap Radar & Daily Reflection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Skill Gap Radar Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Skill Gap Analysis</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Technical competencies overview</p>
            </div>
            <button className="flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
              <Download size={14} />
              <span>Export</span>
            </button>
          </div>
          <SkillRadar skills={metadata.skills} title="" />
        </div>

        {/* Daily Reflection Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <div className="flex items-center gap-2 mb-4">
            <Edit3 size={18} className="text-violet-600 dark:text-violet-400" />
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Daily Reflection</h3>
          </div>
          
          {!showReflectionInput ? (
            <>
              <div className="mb-6 p-4 bg-gradient-to-br from-blue-50 to-violet-50 dark:from-blue-900/20 dark:to-violet-900/20 rounded-lg border border-blue-100 dark:border-blue-800/50">
                <p className="text-gray-700 dark:text-gray-300 italic text-sm leading-relaxed">
                  "{todayQuote}"
                </p>
              </div>
              <button
                onClick={() => setShowReflectionInput(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-violet-600 dark:bg-violet-600 text-white rounded-lg hover:bg-violet-700 dark:hover:bg-violet-700 transition-colors font-medium text-sm"
              >
                <Edit3 size={16} />
                <span>Write Today's Log</span>
              </button>
            </>
          ) : (
            <div className="space-y-4">
              <textarea
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="What did you learn today? What challenges did you face? What are you grateful for?"
                className="w-full h-32 p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-2 focus:ring-violet-500 dark:focus:ring-violet-400 focus:border-transparent resize-none text-sm transition-colors"
                autoFocus
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSaveReflection}
                  disabled={!reflectionText.trim() || reflectionSaved}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    reflectionSaved
                      ? 'bg-emerald-600 text-white'
                      : reflectionText.trim()
                      ? 'bg-violet-600 text-white hover:bg-violet-700'
                      : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {reflectionSaved ? (
                    <>
                      <Check size={16} />
                      <span>Saved!</span>
                    </>
                  ) : (
                    <span>Save Reflection</span>
                  )}
                </button>
                <button
                  onClick={() => {
                    setShowReflectionInput(false);
                    setReflectionText('');
                  }}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Contributions Summary */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Contributions Summary</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Your activity across the platform</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
            View Details
            <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {contributionsSummary.map((item, idx) => (
            <div key={idx} className="text-center p-4 bg-gradient-to-br from-blue-50 to-violet-50 dark:from-blue-900/20 dark:to-violet-900/20 rounded-lg border border-blue-100 dark:border-blue-800/50">
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">{item.count}</p>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{item.label}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{item.change}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;