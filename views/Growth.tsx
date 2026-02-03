import React, { useState } from 'react';
import { TrendingUp, Target, Calendar, Plus, CheckCircle2, Circle } from 'lucide-react';

interface TimelineItem {
  id: string;
  date: string;
  title: string;
  type: 'academic' | 'technical' | 'milestone';
  completed: boolean;
}

const Growth: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'academic' | 'technical'>('academic');

  const activeGoals = [
    {
      id: '1',
      title: 'Complete Advanced Machine Learning Specialization',
      category: 'academic',
      progress: 75,
      deadline: 'Feb 28, 2026',
      milestones: [
        { id: 'm1', title: 'Neural Networks Module', completed: true },
        { id: 'm2', title: 'Deep Learning Module', completed: true },
        { id: 'm3', title: 'Reinforcement Learning', completed: false },
        { id: 'm4', title: 'Final Project', completed: false }
      ]
    },
    {
      id: '2',
      title: 'Build Full-Stack IoT Dashboard',
      category: 'technical',
      progress: 60,
      deadline: 'Mar 15, 2026',
      milestones: [
        { id: 'm1', title: 'Design Architecture', completed: true },
        { id: 'm2', title: 'Backend API Development', completed: true },
        { id: 'm3', title: 'Frontend Development', completed: false },
        { id: 'm4', title: 'Device Integration', completed: false }
      ]
    },
    {
      id: '3',
      title: 'Research Paper on Edge Computing',
      category: 'academic',
      progress: 45,
      deadline: 'Apr 10, 2026',
      milestones: [
        { id: 'm1', title: 'Literature Review', completed: true },
        { id: 'm2', title: 'Methodology Design', completed: false },
        { id: 'm3', title: 'Data Collection', completed: false },
        { id: 'm4', title: 'Paper Writing', completed: false }
      ]
    }
  ];

  const timeline: TimelineItem[] = [
    { id: 't1', date: 'Feb 2026', title: 'Complete ML Specialization', type: 'academic', completed: false },
    { id: 't2', date: 'Mar 2026', title: 'Launch IoT Dashboard', type: 'technical', completed: false },
    { id: 't3', date: 'Apr 2026', title: 'Submit Research Paper', type: 'academic', completed: false },
    { id: 't4', date: 'May 2026', title: 'Lead Technical Workshop', type: 'milestone', completed: false }
  ];

  const filteredGoals = activeGoals.filter(goal => goal.category === selectedCategory);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'academic':
        return 'bg-blue-600 dark:bg-blue-500';
      case 'technical':
        return 'bg-violet-600 dark:bg-violet-500';
      case 'milestone':
        return 'bg-emerald-600 dark:bg-emerald-500';
      default:
        return 'bg-gray-600 dark:bg-gray-500';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Growth Journey</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Track your progress and plan your path to success
        </p>
      </div>

      {/* Category Selector & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Active Goals</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              <Plus size={16} />
              <span>New Goal</span>
            </button>
          </div>

          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setSelectedCategory('academic')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === 'academic'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Academic Growth
            </button>
            <button
              onClick={() => setSelectedCategory('technical')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === 'technical'
                  ? 'bg-violet-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Technical Growth
            </button>
          </div>

          <div className="space-y-6">
            {filteredGoals.map(goal => (
              <div key={goal.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-md dark:hover:shadow-gray-900/50 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1 text-sm">{goal.title}</h4>
                    <div className="flex items-center gap-2">
                      <Calendar size={12} className="text-gray-400 dark:text-gray-500" />
                      <span className="text-xs text-gray-500 dark:text-gray-400">Due: {goal.deadline}</span>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">{goal.progress}%</span>
                </div>

                <div className="mb-4">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-1.5 rounded-full transition-all ${
                        selectedCategory === 'academic' ? 'bg-blue-600' : 'bg-violet-600'
                      }`}
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {goal.milestones.map(milestone => (
                    <div key={milestone.id} className="flex items-center gap-3">
                      {milestone.completed ? (
                        <CheckCircle2 size={16} className="text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
                      ) : (
                        <Circle size={16} className="text-gray-300 dark:text-gray-600 flex-shrink-0" />
                      )}
                      <span className={`text-sm ${
                        milestone.completed ? 'text-gray-500 dark:text-gray-500 line-through' : 'text-gray-700 dark:text-gray-300'
                      }`}>
                        {milestone.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">Progress Stats</h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Total Goals</span>
                <TrendingUp size={16} className="text-blue-600 dark:text-blue-400" />
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">8</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">3 active</p>
            </div>

            <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-100 dark:border-emerald-800/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Completed</span>
                <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">5</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">62.5% success rate</p>
            </div>

            <div className="p-4 bg-violet-50 dark:bg-violet-900/20 rounded-lg border border-violet-100 dark:border-violet-800/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Avg. Progress</span>
                <Target size={16} className="text-violet-600 dark:text-violet-400" />
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">60%</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">On active goals</p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-6">Growth Timeline</h3>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
          <div className="space-y-6">
            {timeline.map((item, idx) => (
              <div key={item.id} className="relative flex items-start gap-4 pl-10">
                <div className={`absolute left-0 w-8 h-8 rounded-full ${getTypeColor(item.type)} flex items-center justify-center shadow-sm`}>
                  {item.completed ? (
                    <CheckCircle2 size={14} className="text-white" />
                  ) : (
                    <span className="text-white text-xs font-bold">{idx + 1}</span>
                  )}
                </div>
                <div className="flex-1 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{item.title}</h4>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{item.date}</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 capitalize">{item.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Growth;