export enum UserRole {
  MEMBER = 'MEMBER',
  CORE_MEMBER = 'CORE_MEMBER',
  EXECUTIVE = 'EXECUTIVE'
}

export enum VerificationStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  NOT_VERIFIED = 'NOT_VERIFIED'
}

export enum GoalCategory {
  ACADEMIC = 'ACADEMIC',
  TECHNICAL = 'TECHNICAL',
  CAREER = 'CAREER',
  PERSONAL = 'PERSONAL'
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export interface User {
  id: string;
  name: string;
  email: string;
  ieeeId: string;
  role: UserRole;
  verificationStatus: VerificationStatus;
  gisScore: number;
  weeklyStreak: number;
  dailyStreak: number;
  joinDate: string;
  profileImage?: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  priority: Priority;
  progress: number;
  targetDate: string;
  createdAt: string;
  status: 'active' | 'completed' | 'paused';
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  completedDate?: string;
}

export interface Skill {
  name: string;
  level: number;
  maxLevel: number;
  category: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  type: 'certification' | 'award' | 'contribution' | 'badge';
  date: string;
  issuer: string;
  verified: boolean;
  imageUrl?: string;
  certificateUrl?: string;
}

export interface CareerEntry {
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

export interface Contribution {
  id: string;
  title: string;
  type: 'project' | 'event' | 'workshop' | 'publication';
  date: string;
  description: string;
  impact: string;
  verified: boolean;
}

export interface AnalyticsRecord {
  date: string;
  gisScore: number;
  academicGrowth: number;
  technicalGrowth: number;
  careerGrowth: number;
  personalGrowth: number;
}

export interface GISBreakdown {
  academic: number;
  technical: number;
  leadership: number;
  contribution: number;
  total: number;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  roles: UserRole[];
}