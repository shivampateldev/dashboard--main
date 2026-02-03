import React from 'react';
import { TrendingUp, Flame, Trophy } from 'lucide-react';

interface GISCardProps {
  gisScore: number;
  weeklyStreak: number;
  dailyStreak: number;
  milestonesCount?: number;
  showTrend?: boolean;
  trendDirection?: 'up' | 'down' | 'neutral';
}

const GISCard: React.FC<GISCardProps> = ({
  gisScore,
  weeklyStreak,
  dailyStreak,
  milestonesCount = 0,
  showTrend = true,
  trendDirection = 'up'
}) => {
  const getScoreLevel = (score: number): { label: string; color: string; darkColor: string } => {
    if (score >= 751) return { label: 'Expert', color: 'text-violet-600', darkColor: 'dark:text-violet-400' };
    if (score >= 501) return { label: 'Advanced', color: 'text-blue-600', darkColor: 'dark:text-blue-400' };
    if (score >= 251) return { label: 'Intermediate', color: 'text-emerald-600', darkColor: 'dark:text-emerald-400' };
    return { label: 'Beginner', color: 'text-amber-600', darkColor: 'dark:text-amber-400' };
  };

  const scoreLevel = getScoreLevel(gisScore);
  const progressPercentage = (gisScore / 1000) * 100;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">GIS Score</h3>
        {showTrend && (
          <div className={`flex items-center gap-1.5 text-sm ${
            trendDirection === 'up' ? 'text-emerald-600 dark:text-emerald-400' : 
            trendDirection === 'down' ? 'text-red-600 dark:text-red-400' : 
            'text-gray-600 dark:text-gray-400'
          }`}>
            <TrendingUp size={14} />
            <span className="text-xs font-medium">+12 this week</span>
          </div>
        )}
      </div>

      <div className="mb-6">
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-4xl font-bold text-gray-900 dark:text-gray-100">{gisScore}</span>
          <span className="text-base text-gray-500 dark:text-gray-400">/ 1000</span>
          <span className={`ml-auto text-sm font-semibold ${scoreLevel.color} ${scoreLevel.darkColor}`}>
            {scoreLevel.label}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-600 to-violet-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-100 dark:border-amber-800/50">
          <div className="flex items-center justify-center mb-1.5">
            <Flame size={18} className="text-amber-600 dark:text-amber-400" />
          </div>
          <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{dailyStreak}</p>
          <p className="text-[11px] text-gray-600 dark:text-gray-400 font-medium">Day Streak</p>
        </div>

        <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800/50">
          <div className="flex items-center justify-center mb-1.5">
            <Flame size={18} className="text-blue-600 dark:text-blue-400" />
          </div>
          <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{weeklyStreak}</p>
          <p className="text-[11px] text-gray-600 dark:text-gray-400 font-medium">Week Streak</p>
        </div>

        <div className="text-center p-3 bg-violet-50 dark:bg-violet-900/20 rounded-lg border border-violet-100 dark:border-violet-800/50">
          <div className="flex items-center justify-center mb-1.5">
            <Trophy size={18} className="text-violet-600 dark:text-violet-400" />
          </div>
          <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{milestonesCount}</p>
          <p className="text-[11px] text-gray-600 dark:text-gray-400 font-medium">Milestones</p>
        </div>
      </div>
    </div>
  );
};

export default GISCard;