import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, Award, Target, Download, Calendar } from 'lucide-react';
import SkillRadar from '../components/SkillRadar';
import { useTheme } from '../App';
import metadata from '../metadata.json';

const ExecAnalytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const growthTrendData = [
    { month: 'Aug', gis: 520, members: 45 },
    { month: 'Sep', gis: 548, members: 52 },
    { month: 'Oct', gis: 580, members: 58 },
    { month: 'Nov', gis: 612, members: 63 },
    { month: 'Dec', gis: 645, members: 68 },
    { month: 'Jan', gis: 670, members: 72 },
    { month: 'Feb', gis: 687, members: 75 }
  ];

  const categoryBreakdownData = [
    { category: 'Academic', score: 185, target: 250 },
    { category: 'Technical', score: 210, target: 250 },
    { category: 'Leadership', score: 162, target: 250 },
    { category: 'Contribution', score: 130, target: 250 }
  ];

  const memberDistribution = [
    { level: 'Beginner', count: 28, percentage: 37 },
    { level: 'Intermediate', count: 32, percentage: 43 },
    { level: 'Advanced', count: 12, percentage: 16 },
    { level: 'Expert', count: 3, percentage: 4 }
  ];

  const topPerformers = [
    { id: 1, name: 'Rajesh Kumar', gis: 687, change: '+12', trend: 'up' },
    { id: 2, name: 'Priya Sharma', gis: 672, change: '+15', trend: 'up' },
    { id: 3, name: 'Amit Patel', gis: 658, change: '+8', trend: 'up' },
    { id: 4, name: 'Sneha Reddy', gis: 645, change: '+10', trend: 'up' },
    { id: 5, name: 'Vikram Singh', gis: 632, change: '+7', trend: 'up' }
  ];

  const skillGapAnalysis = metadata.skills;

  const keyMetrics = [
    {
      label: 'Average GIS Score',
      value: '542',
      change: '+8.5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'blue'
    },
    {
      label: 'Active Members',
      value: '75',
      change: '+4.2%',
      trend: 'up',
      icon: Users,
      color: 'green'
    },
    {
      label: 'Achievements',
      value: '287',
      change: '+12.3%',
      trend: 'up',
      icon: Award,
      color: 'purple'
    },
    {
      label: 'Goals Completed',
      value: '94',
      change: '+6.8%',
      trend: 'up',
      icon: Target,
      color: 'orange'
    }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Executive Analytics</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Comprehensive insights into member growth and performance
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
            <Download size={16} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {keyMetrics.map((metric, idx) => {
          const Icon = metric.icon;
          const colorClasses = {
            blue: 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
            green: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
            purple: 'bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400',
            orange: 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
          };

          return (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 transition-colors duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg ${colorClasses[metric.color as keyof typeof colorClasses]}`}>
                  <Icon size={18} />
                </div>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <TrendingUp size={10} />
                  {metric.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">{metric.value}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">{metric.label}</p>
            </div>
          );
        })}
      </div>

      {/* Time Range Selector */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6 transition-colors duration-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-gray-600 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Time Range:</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setTimeRange('week')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                timeRange === 'week'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setTimeRange('month')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                timeRange === 'month'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setTimeRange('year')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                timeRange === 'year'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Year
            </button>
          </div>
        </div>
      </div>

      {/* Growth Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">GIS Growth Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={growthTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="month" stroke={isDark ? '#9ca3af' : '#6b7280'} style={{ fontSize: '12px' }} />
              <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? '#1f2937' : '#ffffff',
                  border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
                  borderRadius: '8px',
                  color: isDark ? '#f3f4f6' : '#111827'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line
                type="monotone"
                dataKey="gis"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 3 }}
                name="Average GIS Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">Member Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={growthTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="month" stroke={isDark ? '#9ca3af' : '#6b7280'} style={{ fontSize: '12px' }} />
              <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? '#1f2937' : '#ffffff',
                  border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
                  borderRadius: '8px',
                  color: isDark ? '#f3f4f6' : '#111827'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line
                type="monotone"
                dataKey="members"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: '#10b981', r: 3 }}
                name="Active Members"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* GIS Breakdown & Member Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">GIS Category Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryBreakdownData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="category" stroke={isDark ? '#9ca3af' : '#6b7280'} style={{ fontSize: '11px' }} />
              <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} style={{ fontSize: '11px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? '#1f2937' : '#ffffff',
                  border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
                  borderRadius: '8px',
                  color: isDark ? '#f3f4f6' : '#111827'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="score" fill="#3b82f6" name="Current Score" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" fill={isDark ? '#4b5563' : '#e5e7eb'} name="Target" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">Member Distribution by Level</h3>
          <div className="space-y-4">
            {memberDistribution.map((item) => (
              <div key={item.level}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.level}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{item.count} members ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-violet-600 h-2 rounded-full transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skill Gap Analysis & Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkillRadar skills={skillGapAnalysis} title="Skill Gap Analysis" />

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Top Performers</h3>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {topPerformers.map((performer, idx) => (
              <div
                key={performer.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100 text-sm">{performer.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">GIS Score: {performer.gis}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <TrendingUp size={10} />
                    {performer.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecAnalytics;