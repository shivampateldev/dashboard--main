import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Skill } from '../types';
import { useTheme } from '../App';

interface SkillRadarProps {
  skills: Skill[];
  title?: string;
}

const SkillRadar: React.FC<SkillRadarProps> = ({ skills, title = 'Skill Assessment' }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const data = skills.map(skill => ({
    skill: skill.name,
    current: skill.level,
    target: skill.maxLevel,
    fullMark: skill.maxLevel
  }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
      {title && <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">{title}</h3>}
      
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={data}>
          <PolarGrid stroke={isDark ? '#374151' : '#e5e7eb'} strokeWidth={1} />
          <PolarAngleAxis 
            dataKey="skill" 
            tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 11, fontWeight: 500 }}
          />
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, 10]} 
            tick={{ fill: isDark ? '#6b7280' : '#9ca3af', fontSize: 10 }}
            stroke={isDark ? '#4b5563' : '#d1d5db'}
          />
          <Radar
            name="Current Level"
            dataKey="current"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={isDark ? 0.3 : 0.5}
            strokeWidth={2}
          />
          <Radar
            name="Target Level"
            dataKey="target"
            stroke="#8b5cf6"
            fill="#8b5cf6"
            fillOpacity={isDark ? 0.15 : 0.2}
            strokeDasharray="4 4"
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>

      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-600" />
          <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">Current Level</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-violet-600" />
          <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">Target Level</span>
        </div>
      </div>
    </div>
  );
};

export default SkillRadar;