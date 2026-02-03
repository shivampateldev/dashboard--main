import { UserRole, NavigationItem } from './types';

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.MEMBER]: 'Member',
  [UserRole.CORE_MEMBER]: 'Core Member',
  [UserRole.EXECUTIVE]: 'Executive'
};

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    roles: [UserRole.MEMBER, UserRole.CORE_MEMBER, UserRole.EXECUTIVE]
  },
  {
    id: 'growth',
    label: 'Growth Journey',
    icon: 'TrendingUp',
    roles: [UserRole.MEMBER, UserRole.CORE_MEMBER, UserRole.EXECUTIVE]
  },
  {
    id: 'goals',
    label: 'Goals',
    icon: 'Target',
    roles: [UserRole.MEMBER, UserRole.CORE_MEMBER, UserRole.EXECUTIVE]
  },
  {
    id: 'career',
    label: 'Career Hub',
    icon: 'Briefcase',
    roles: [UserRole.MEMBER, UserRole.CORE_MEMBER, UserRole.EXECUTIVE]
  },
  {
    id: 'achievements',
    label: 'Achievements',
    icon: 'Award',
    roles: [UserRole.MEMBER, UserRole.CORE_MEMBER, UserRole.EXECUTIVE]
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: 'BarChart3',
    roles: [UserRole.EXECUTIVE]
  }
];

export const GIS_SCORE_RANGES = {
  BEGINNER: { min: 0, max: 250, label: 'Beginner' },
  INTERMEDIATE: { min: 251, max: 500, label: 'Intermediate' },
  ADVANCED: { min: 501, max: 750, label: 'Advanced' },
  EXPERT: { min: 751, max: 1000, label: 'Expert' }
};

export const MOCK_CONFIG = {
  DEFAULT_ROLE: UserRole.MEMBER,
  ENABLE_ROLE_SWITCHING: true,
  MAX_GOALS: 10,
  MAX_STREAK_DAYS: 365
};

export const SKILL_CATEGORIES = [
  'Programming',
  'Hardware',
  'Leadership',
  'Communication',
  'Research',
  'Design'
];

export const GOAL_COLORS: Record<string, string> = {
  ACADEMIC: 'bg-blue-600',
  TECHNICAL: 'bg-violet-600',
  CAREER: 'bg-emerald-600',
  PERSONAL: 'bg-amber-600'
};

export const PRIORITY_COLORS: Record<string, string> = {
  LOW: 'bg-gray-500',
  MEDIUM: 'bg-amber-500',
  HIGH: 'bg-red-500'
};