import React, { useState } from 'react';
import { Plus, Search, Filter, Target, Calendar, Flag, CheckCircle2, Clock, Trash2, Edit } from 'lucide-react';
import { GoalCategory, Priority } from '../types';
import { GOAL_COLORS, PRIORITY_COLORS } from '../constants';

interface Goal {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  priority: Priority;
  progress: number;
  targetDate: string;
  status: 'active' | 'completed' | 'paused';
}

const Goals: React.FC = () => {
  const [showNewGoalModal, setShowNewGoalModal] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const goals: Goal[] = [
    {
      id: '1',
      title: 'Complete Advanced Machine Learning Specialization',
      description: 'Finish all modules and obtain certification from Coursera',
      category: GoalCategory.ACADEMIC,
      priority: Priority.HIGH,
      progress: 75,
      targetDate: '2026-02-28',
      status: 'active'
    },
    {
      id: '2',
      title: 'Build Full-Stack IoT Dashboard',
      description: 'Create a production-ready IoT monitoring dashboard with real-time data',
      category: GoalCategory.TECHNICAL,
      priority: Priority.HIGH,
      progress: 60,
      targetDate: '2026-03-15',
      status: 'active'
    },
    {
      id: '3',
      title: 'Attend IEEE International Conference',
      description: 'Present research paper at IEEE conference in Singapore',
      category: GoalCategory.CAREER,
      priority: Priority.MEDIUM,
      progress: 30,
      targetDate: '2026-05-20',
      status: 'active'
    },
    {
      id: '4',
      title: 'Learn Arduino & Embedded Systems',
      description: 'Complete 5 Arduino projects and document them',
      category: GoalCategory.TECHNICAL,
      priority: Priority.MEDIUM,
      progress: 40,
      targetDate: '2026-04-10',
      status: 'active'
    },
    {
      id: '5',
      title: 'Improve Public Speaking Skills',
      description: 'Join Toastmasters and deliver 10 speeches',
      category: GoalCategory.PERSONAL,
      priority: Priority.LOW,
      progress: 20,
      targetDate: '2026-06-30',
      status: 'active'
    },
    {
      id: '6',
      title: 'Complete Data Structures Course',
      description: 'Master all fundamental data structures and algorithms',
      category: GoalCategory.ACADEMIC,
      priority: Priority.HIGH,
      progress: 100,
      targetDate: '2026-01-20',
      status: 'completed'
    }
  ];

  const filteredGoals = goals.filter(goal => {
    const matchesCategory = filterCategory === 'all' || goal.category === filterCategory;
    const matchesSearch = goal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         goal.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: GoalCategory) => {
    switch (category) {
      case GoalCategory.ACADEMIC:
        return '📚';
      case GoalCategory.TECHNICAL:
        return '💻';
      case GoalCategory.CAREER:
        return '💼';
      case GoalCategory.PERSONAL:
        return '🎯';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">Active</span>;
      case 'completed':
        return <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">Completed</span>;
      case 'paused':
        return <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">Paused</span>;
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Goals</h1>
        <p className="text-gray-600">
          Create, track, and achieve your personal and professional goals
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Target size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{goals.length}</p>
              <p className="text-sm text-gray-600">Total Goals</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle2 size={20} className="text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {goals.filter(g => g.status === 'completed').length}
              </p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Clock size={20} className="text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {goals.filter(g => g.status === 'active').length}
              </p>
              <p className="text-sm text-gray-600">In Progress</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Flag size={20} className="text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {goals.filter(g => g.priority === Priority.HIGH).length}
              </p>
              <p className="text-sm text-gray-600">High Priority</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6 border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search goals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value={GoalCategory.ACADEMIC}>Academic</option>
              <option value={GoalCategory.TECHNICAL}>Technical</option>
              <option value={GoalCategory.CAREER}>Career</option>
              <option value={GoalCategory.PERSONAL}>Personal</option>
            </select>

            <button
              onClick={() => setShowNewGoalModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">New Goal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Goals List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredGoals.map(goal => (
          <div
            key={goal.id}
            className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{getCategoryIcon(goal.category)}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{goal.title}</h3>
                  <p className="text-sm text-gray-600">{goal.description}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit size={16} className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={16} className="text-red-600" />
                </button>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Progress</span>
                <span className="text-sm font-semibold text-gray-900">{goal.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className={`h-2.5 rounded-full transition-all ${GOAL_COLORS[goal.category]}`}
                  style={{ width: `${goal.progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-gray-400" />
                  <span className="text-xs text-gray-600">{formatDate(goal.targetDate)}</span>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${PRIORITY_COLORS[goal.priority]} text-white`}>
                  {goal.priority}
                </span>
              </div>
              {getStatusBadge(goal.status)}
            </div>
          </div>
        ))}
      </div>

      {filteredGoals.length === 0 && (
        <div className="text-center py-12">
          <Target size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No goals found matching your criteria</p>
        </div>
      )}

      {/* New Goal Modal Placeholder */}
      {showNewGoalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Create New Goal</h3>
            <p className="text-gray-600 mb-4">Goal creation form would appear here</p>
            <button
              onClick={() => setShowNewGoalModal(false)}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Goals;