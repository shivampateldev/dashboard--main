import React, { useState } from 'react';
import { Award, Download, Share2, CheckCircle, Calendar, Shield, Trophy, Medal, Star } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  type: 'certification' | 'award' | 'contribution' | 'badge';
  date: string;
  issuer: string;
  verified: boolean;
  imageUrl?: string;
}

const Achievements: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('all');

  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'Machine Learning Specialization',
      description: 'Completed comprehensive ML course covering neural networks, deep learning, and practical applications',
      type: 'certification',
      date: '2026-01-15',
      issuer: 'Coursera / Stanford University',
      verified: true,
      imageUrl: '🎓'
    },
    {
      id: '2',
      title: 'Best Technical Project Award',
      description: 'Awarded for outstanding IoT dashboard project at IEEE TechFest 2025',
      type: 'award',
      date: '2025-12-10',
      issuer: 'IEEE Student Branch',
      verified: true,
      imageUrl: '🏆'
    },
    {
      id: '3',
      title: 'Python for Data Science',
      description: 'Professional certification in Python programming and data analysis',
      type: 'certification',
      date: '2025-11-20',
      issuer: 'IBM',
      verified: true,
      imageUrl: '🐍'
    },
    {
      id: '4',
      title: 'Outstanding Contributor Badge',
      description: 'Recognized for exceptional contributions to IEEE community projects',
      type: 'badge',
      date: '2025-10-05',
      issuer: 'IEEE',
      verified: true,
      imageUrl: '⭐'
    },
    {
      id: '5',
      title: 'Published Research Paper',
      description: 'First author on "Edge Computing for IoT Applications" published in IEEE conference proceedings',
      type: 'contribution',
      date: '2025-09-15',
      issuer: 'IEEE International Conference',
      verified: true,
      imageUrl: '📄'
    },
    {
      id: '6',
      title: 'Leadership Excellence Award',
      description: 'Recognized for outstanding leadership as Technical Lead',
      type: 'award',
      date: '2025-08-01',
      issuer: 'IEEE Student Branch',
      verified: true,
      imageUrl: '👔'
    },
    {
      id: '7',
      title: 'Arduino Fundamentals',
      description: 'Completed certification in embedded systems and Arduino programming',
      type: 'certification',
      date: '2025-07-10',
      issuer: 'Arduino Academy',
      verified: true,
      imageUrl: '🔧'
    },
    {
      id: '8',
      title: '10-Week Streak Champion',
      description: 'Maintained consistent learning streak for 10 consecutive weeks',
      type: 'badge',
      date: '2025-06-20',
      issuer: 'ASCENDRA Platform',
      verified: true,
      imageUrl: '🔥'
    }
  ];

  const filteredAchievements = filterType === 'all' 
    ? achievements 
    : achievements.filter(a => a.type === filterType);

  const stats = {
    total: achievements.length,
    certifications: achievements.filter(a => a.type === 'certification').length,
    awards: achievements.filter(a => a.type === 'award').length,
    badges: achievements.filter(a => a.type === 'badge').length,
    contributions: achievements.filter(a => a.type === 'contribution').length
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'certification':
        return <Award size={20} className="text-blue-600" />;
      case 'award':
        return <Trophy size={20} className="text-yellow-600" />;
      case 'badge':
        return <Medal size={20} className="text-purple-600" />;
      case 'contribution':
        return <Star size={20} className="text-green-600" />;
      default:
        return <Award size={20} className="text-gray-600" />;
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'certification':
        return 'bg-blue-100 text-blue-700';
      case 'award':
        return 'bg-yellow-100 text-yellow-700';
      case 'badge':
        return 'bg-purple-100 text-purple-700';
      case 'contribution':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Achievements</h1>
        <p className="text-gray-600">
          Your certifications, awards, and verified contributions
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Shield size={20} className="text-gray-600" />
            <span className="text-2xl font-bold text-gray-900">{stats.total}</span>
          </div>
          <p className="text-sm text-gray-600">Total</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Award size={20} className="text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">{stats.certifications}</span>
          </div>
          <p className="text-sm text-gray-600">Certifications</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Trophy size={20} className="text-yellow-600" />
            <span className="text-2xl font-bold text-gray-900">{stats.awards}</span>
          </div>
          <p className="text-sm text-gray-600">Awards</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Medal size={20} className="text-purple-600" />
            <span className="text-2xl font-bold text-gray-900">{stats.badges}</span>
          </div>
          <p className="text-sm text-gray-600">Badges</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Star size={20} className="text-green-600" />
            <span className="text-2xl font-bold text-gray-900">{stats.contributions}</span>
          </div>
          <p className="text-sm text-gray-600">Contributions</p>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6 border border-gray-100">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Achievements
          </button>
          <button
            onClick={() => setFilterType('certification')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'certification'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Certifications
          </button>
          <button
            onClick={() => setFilterType('award')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'award'
                ? 'bg-yellow-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Awards
          </button>
          <button
            onClick={() => setFilterType('badge')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'badge'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Badges
          </button>
          <button
            onClick={() => setFilterType('contribution')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'contribution'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Contributions
          </button>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAchievements.map((achievement) => (
          <div
            key={achievement.id}
            className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow"
          >
            {/* Achievement Icon */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 flex items-center justify-center">
              <span className="text-6xl">{achievement.imageUrl}</span>
            </div>

            {/* Achievement Details */}
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
                    {achievement.verified && (
                      <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                    )}
                  </div>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getTypeBadgeColor(achievement.type)}`}>
                    {achievement.type.charAt(0).toUpperCase() + achievement.type.slice(1)}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4">{achievement.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Calendar size={14} />
                  <span>{formatDate(achievement.date)}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Shield size={14} />
                  <span>{achievement.issuer}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  <Download size={14} />
                  <span>Download</span>
                </button>
                <button className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Share2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAchievements.length === 0 && (
        <div className="text-center py-12">
          <Award size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No achievements found in this category</p>
        </div>
      )}
    </div>
  );
};

export default Achievements;