export enum PlanStatus {
  DRAFT = 'DRAFT',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  ABANDONED = 'ABANDONED',
}

export enum CourseStatus {
  WANT_TO_LEARN = 'WANT_TO_LEARN',
  LEARNING = 'LEARNING',
  COMPLETED = 'COMPLETED',
}

export enum StudyMood {
  GOOD = 'GOOD',
  NORMAL = 'NORMAL',
  BAD = 'BAD',
}

export interface User {
  id: number;
  username: string;
  nickname: string;
  email: string;
  avatar: string;
  role: string;
  status: number;
  createTime: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  nickname: string;
  email: string;
}

export interface LearningPlan {
  id: number;
  userId: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: PlanStatus;
  aiGenerated: boolean;
  createTime: string;
  updateTime: string;
}

export interface LearningPlanRequest {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: PlanStatus;
}

export interface AiPlanRequest {
  subject: string;
  duration: string;
  level: string;
  goals: string;
}

export interface Course {
  id: number;
  userId: number;
  title: string;
  description: string;
  category: string;
  coverUrl: string;
  resourceUrl: string;
  status: CourseStatus;
  createTime: string;
  updateTime: string;
}

export interface CourseRequest {
  title: string;
  description: string;
  category: string;
  status: CourseStatus;
}

export interface StudyRecord {
  id: number;
  userId: number;
  planId: number;
  courseId: number;
  studyDate: string;
  durationMinutes: number;
  content: string;
  mood: StudyMood;
  createTime: string;
  planTitle?: string;
  courseTitle?: string;
}

export interface StudyRecordRequest {
  planId: number;
  courseId: number;
  studyDate: string;
  durationMinutes: number;
  content: string;
  mood: StudyMood;
}

export interface StudyStats {
  totalMinutes: number;
  totalHours: number;
  totalDays: number;
  totalRecords: number;
  averageMinutesPerDay: number;
}

export interface Result<T> {
  code: number;
  message: string;
  data: T;
}

export interface ChatRequest {
  message: string;
  context?: string;
}

export interface ChatResponse {
  reply: string;
}
