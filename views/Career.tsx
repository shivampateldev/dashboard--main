import React, { useState } from 'react';
import { Briefcase, Plus, CheckCircle, Clock, Download, FileText, Building, Calendar, Award } from 'lucide-react';

interface CareerEntry {
  id: string;
  role: string;
  organization: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  contributions: string[];
  verified: boolean;
}

const Career: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'contributions'>('experience');

  const currentRole = {
    role: 'Technical Lead - IoT Division',
    organization: 'IEEE Student Branch',
    target: 'Senior Technical Lead',
    verificationStatus: 'verified' as const,
    progress: 75
  };

  const experiences: CareerEntry[] = [
    {
      id: '1',
      role: 'Technical Lead - IoT Division',
      organization: 'IEEE Student Branch',
      startDate: '2024-08-01',
      current: true,
      description: 'Leading a team of 8 members in developing IoT solutions for smart campus initiatives',
      contributions: [
        'Developed smart attendance system using RFID',
        'Organized 3 technical workshops on IoT',
        'Mentored 5 junior members'
      ],
      verified: true
    },
    {
      id: '2',
      role: 'Core Member',
      organization: 'IEEE Computer Society',
      startDate: '2023-09-01',
      endDate: '2024-07-31',
      current: false,
      description: 'Contributed to organizing technical events and hackathons',
      contributions: [
        'Co-organized IEEE Hackathon 2024',
        'Managed event logistics for 200+ participants',
        'Coordinated with industry mentors'
      ],
      verified: true
    },
    {
      id: '3',
      role: 'Research Intern',
      organization: 'AI Research Lab',
      startDate: '2023-06-01',
      endDate: '2023-08-31',
      current: false,
      description: 'Worked on machine learning models for predictive maintenance',
      contributions: [
        'Developed ML model with 92% accuracy',
        'Published research paper in conference',
        'Created dataset documentation'
      ],
      verified: true
    }
  ];

  const contributionLogs = [
    {
      id: '1',
      title: 'Smart Campus IoT Dashboard',
      type: 'project',
      date: '2026-01-15',
      impact: 'Deployed across 3 departments, serving 500+ users',
      verified: true
    },
    {
      id: '2',
      title: 'IEEE International Conference Paper',
      type: 'publication',
      date: '2025-11-20',
      impact: 'Cited by 5 researchers, presented at international forum',
      verified: true
    },
    {
      id: '3',
      title: 'IoT Workshop Series',
      type: 'workshop',
      date: '2025-10-10',
      impact: 'Trained 80+ students in IoT fundamentals',
      verified: true
    },
    {
      id: '4',
      title: 'Tech Fest Organization',
      type: 'event',
      date: '2025-09-05',
      impact: 'Managed event with 300+ participants',
      verified: false
    }
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });
  };

  const getContributionIcon = (type: string) => {
    switch (type) {
      case 'project':
        return <Briefcase size={16} className="text-purple-600" />;
      case 'publication':
        return <FileText size={16} className="text-blue-600" />;
      case 'workshop':
        return <Award size={16} className="text-green-600" />;
      case 'event':
        return <Building size={16} className="text-orange-600" />;
      default:
        return <Briefcase size={16} className="text-gray-600" />;
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Hub</h1>
        <p className="text-gray-600">
          Track your professional journey and build your IEEE portfolio
        </p>
      </div>

      {/* Current Role Card */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 mb-8 text-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-2xl font-bold">{currentRole.role}</h2>
              {currentRole.verificationStatus === 'verified' && (
                <CheckCircle size={20} className="text-green-400" />
              )}
            </div>
            <p className="text-blue-100 flex items-center gap-2">
              <Building size={16} />
              {currentRole.organization}
            </p>
          </div>
          <button className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm">
            Update Role
          </button>
        </div>

        <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Career Path Progress</span>
            <span className="text-sm font-bold">{currentRole.progress}%</span>
          </div>
          <div className="w-full bg-white bg-opacity-30 rounded-full h-2.5 mb-2">
            <div
              className="bg-white h-2.5 rounded-full transition-all"
              style={{ width: `${currentRole.progress}%` }}
            />
          </div>
          <p className="text-sm text-blue-100">Target: {currentRole.target}</p>
        </div>
      </div>

      {/* Resume Generator Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">IEEE Resume Generator</h3>
            <p className="text-sm text-gray-600">
              Generate a professional resume with your verified IEEE contributions
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <FileText size={18} />
              <span className="font-medium">Preview</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download size={18} />
              <span className="font-medium">Export PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('experience')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'experience'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          Experience Records
        </button>
        <button
          onClick={() => setActiveTab('contributions')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'contributions'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          Contribution Logs
        </button>
      </div>

      {/* Experience Records */}
      {activeTab === 'experience' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Your Experience</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={18} />
              <span>Add Experience</span>
            </button>
          </div>

          {experiences.map((exp) => (
            <div key={exp.id} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <Briefcase size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-lg font-semibold text-gray-900">{exp.role}</h4>
                      {exp.verified && <CheckCircle size={18} className="text-green-500" />}
                    </div>
                    <p className="text-gray-700 font-medium mb-1">{exp.organization}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar size={14} />
                      <span>
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate!)}
                      </span>
                      {exp.current && (
                        <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 mb-4">{exp.description}</p>

              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Key Contributions:</p>
                <ul className="space-y-2">
                  {exp.contributions.map((contribution, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{contribution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Contribution Logs */}
      {activeTab === 'contributions' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Verified Contributions</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={18} />
              <span>Log Contribution</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {contributionLogs.map((log) => (
              <div key={log.id} className="bg-white rounded-xl shadow-lg p-5 border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      {getContributionIcon(log.type)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{log.title}</h4>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar size={12} />
                        <span>{formatDate(log.date)}</span>
                        <span className="capitalize px-2 py-0.5 bg-gray-100 rounded-full">
                          {log.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  {log.verified ? (
                    <CheckCircle size={18} className="text-green-500" />
                  ) : (
                    <Clock size={18} className="text-orange-500" />
                  )}
                </div>
                <p className="text-sm text-gray-600">{log.impact}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Career;