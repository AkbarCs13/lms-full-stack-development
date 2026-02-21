export type UserRole = 'admin' | 'teacher' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  avatarUrl?: string;
  department?: string;
  phone?: string;
  address?: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  department: string;
  instructor: string;
  students: number;
  progress?: number;
  rating?: number;
}

export interface Assignment {
  id: string;
  title: string;
  course: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded';
  grade?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

export interface Message {
  id: string;
  from: string;
  subject: string;
  preview: string;
  timestamp: string;
  unread: boolean;
}

export interface DashboardStats {
  totalStudents?: number;
  totalTeachers?: number;
  totalCourses?: number;
  totalDepartments?: number;
  enrolledCourses?: number;
  pendingAssignments?: number;
  averageGrade?: string;
  attendanceRate?: number;
}
