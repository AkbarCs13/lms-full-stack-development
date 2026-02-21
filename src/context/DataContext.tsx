import { createContext, useContext, useState, ReactNode, useCallback } from 'react';

// Types
export interface Student {
  id: string;
  name: string;
  email: string;
  department: string;
  rollNumber: string;
  status: 'active' | 'inactive' | 'pending';
  enrolledCourses: string[];
  gpa: number;
  avatar: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  department: string;
  courses: string[];
  avatar: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  department: string;
  instructorId: string;
  instructorName: string;
  students: number;
  maxStudents: number;
  progress: number;
  description: string;
  schedule: string;
  credits: number;
  rating: number;
}

export interface Assignment {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  description: string;
  dueDate: string;
  totalMarks: number;
  status: 'open' | 'closed';
  submissions: Submission[];
}

export interface Submission {
  id: string;
  studentId: string;
  studentName: string;
  assignmentId: string;
  submittedAt: string;
  fileName: string;
  status: 'pending' | 'graded';
  grade?: number;
  feedback?: string;
}

export interface Message {
  id: string;
  fromId: string;
  fromName: string;
  fromRole: string;
  toId: string;
  toName: string;
  subject: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  timestamp: string;
  priority: 'low' | 'medium' | 'high';
}

export interface AttendanceRecord {
  id: string;
  courseId: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

interface DataContextType {
  // Data
  students: Student[];
  teachers: Teacher[];
  courses: Course[];
  assignments: Assignment[];
  messages: Message[];
  announcements: Announcement[];
  attendance: AttendanceRecord[];
  toasts: Toast[];
  
  // Actions
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, data: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  
  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  updateTeacher: (id: string, data: Partial<Teacher>) => void;
  deleteTeacher: (id: string) => void;
  
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (id: string, data: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  enrollInCourse: (courseId: string) => void;
  
  addAssignment: (assignment: Omit<Assignment, 'id' | 'submissions'>) => void;
  submitAssignment: (assignmentId: string, submission: Omit<Submission, 'id'>) => void;
  gradeSubmission: (assignmentId: string, submissionId: string, grade: number, feedback: string) => void;
  
  sendMessage: (message: Omit<Message, 'id' | 'timestamp' | 'read'>) => void;
  markMessageRead: (id: string) => void;
  
  addAnnouncement: (announcement: Omit<Announcement, 'id' | 'timestamp'>) => void;
  
  markAttendance: (record: Omit<AttendanceRecord, 'id'>) => void;
  
  showToast: (message: string, type: Toast['type']) => void;
  removeToast: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Initial Data
const initialStudents: Student[] = [
  { id: '1', name: 'Ali Hassan', email: 'ali.hassan@students.usindh.edu.pk', department: 'Computer Science', rollNumber: 'CS-2024-001', status: 'active', enrolledCourses: ['1', '2', '3'], gpa: 3.8, avatar: 'AH' },
  { id: '2', name: 'Fatima Khan', email: 'fatima.khan@students.usindh.edu.pk', department: 'Engineering', rollNumber: 'ENG-2024-002', status: 'active', enrolledCourses: ['1', '4'], gpa: 3.6, avatar: 'FK' },
  { id: '3', name: 'Ahmed Shah', email: 'ahmed.shah@students.usindh.edu.pk', department: 'Business', rollNumber: 'BUS-2024-003', status: 'pending', enrolledCourses: ['5'], gpa: 3.4, avatar: 'AS' },
  { id: '4', name: 'Sara Malik', email: 'sara.malik@students.usindh.edu.pk', department: 'Arts', rollNumber: 'ART-2024-004', status: 'active', enrolledCourses: ['2', '6'], gpa: 3.9, avatar: 'SM' },
  { id: '5', name: 'Usman Ali', email: 'usman.ali@students.usindh.edu.pk', department: 'Science', rollNumber: 'SCI-2024-005', status: 'inactive', enrolledCourses: ['3'], gpa: 3.2, avatar: 'UA' },
  { id: '6', name: 'Ayesha Bibi', email: 'ayesha.bibi@students.usindh.edu.pk', department: 'Computer Science', rollNumber: 'CS-2024-006', status: 'active', enrolledCourses: ['1', '2', '3', '4'], gpa: 3.7, avatar: 'AB' },
];

const initialTeachers: Teacher[] = [
  { id: '1', name: 'Prof. Fatima Shah', email: 'fatima.shah@usindh.edu.pk', department: 'Computer Science', courses: ['1', '2'], avatar: 'FS' },
  { id: '2', name: 'Dr. Ahmed Khan', email: 'ahmed.khan@usindh.edu.pk', department: 'Engineering', courses: ['3', '4'], avatar: 'AK' },
  { id: '3', name: 'Prof. Ali Hassan', email: 'ali.hassan@usindh.edu.pk', department: 'Business', courses: ['5'], avatar: 'AH' },
  { id: '4', name: 'Dr. Sara Malik', email: 'sara.malik@usindh.edu.pk', department: 'Science', courses: ['6'], avatar: 'SM' },
];

const initialCourses: Course[] = [
  { id: '1', name: 'Web Development', code: 'CS301', department: 'Computer Science', instructorId: '1', instructorName: 'Prof. Fatima Shah', students: 45, maxStudents: 50, progress: 68, description: 'Learn modern web development with HTML, CSS, JavaScript, and React', schedule: 'Mon, Wed 10:00 AM', credits: 3, rating: 4.8 },
  { id: '2', name: 'Database Systems', code: 'CS302', department: 'Computer Science', instructorId: '1', instructorName: 'Prof. Fatima Shah', students: 38, maxStudents: 45, progress: 72, description: 'Comprehensive database design and SQL programming', schedule: 'Tue, Thu 2:00 PM', credits: 3, rating: 4.6 },
  { id: '3', name: 'Data Structures', code: 'CS201', department: 'Computer Science', instructorId: '2', instructorName: 'Dr. Ahmed Khan', students: 52, maxStudents: 55, progress: 85, description: 'Fundamental data structures and algorithms', schedule: 'Mon, Fri 11:00 AM', credits: 4, rating: 4.9 },
  { id: '4', name: 'Operating Systems', code: 'CS303', department: 'Computer Science', instructorId: '2', instructorName: 'Dr. Ahmed Khan', students: 40, maxStudents: 50, progress: 55, description: 'Operating system concepts and design', schedule: 'Wed, Fri 9:00 AM', credits: 3, rating: 4.5 },
  { id: '5', name: 'Business Management', code: 'BUS101', department: 'Business', instructorId: '3', instructorName: 'Prof. Ali Hassan', students: 60, maxStudents: 70, progress: 45, description: 'Introduction to business management principles', schedule: 'Tue, Thu 10:00 AM', credits: 3, rating: 4.4 },
  { id: '6', name: 'Physics 101', code: 'PHY101', department: 'Science', instructorId: '4', instructorName: 'Dr. Sara Malik', students: 35, maxStudents: 40, progress: 60, description: 'Fundamental physics concepts', schedule: 'Mon, Wed 3:00 PM', credits: 4, rating: 4.7 },
];

const initialAssignments: Assignment[] = [
  { id: '1', title: 'Project Phase 1', courseId: '1', courseName: 'Web Development', description: 'Build a responsive landing page using HTML, CSS, and JavaScript', dueDate: '2024-12-15', totalMarks: 100, status: 'open', submissions: [
    { id: '1', studentId: '1', studentName: 'Ali Hassan', assignmentId: '1', submittedAt: '2024-12-10', fileName: 'project_phase1.zip', status: 'graded', grade: 92, feedback: 'Excellent work!' },
    { id: '2', studentId: '2', studentName: 'Fatima Khan', assignmentId: '1', submittedAt: '2024-12-11', fileName: 'landing_page.zip', status: 'pending' },
  ]},
  { id: '2', title: 'Lab Report 3', courseId: '2', courseName: 'Database Systems', description: 'Write SQL queries for the given scenarios', dueDate: '2024-12-18', totalMarks: 50, status: 'open', submissions: [
    { id: '3', studentId: '1', studentName: 'Ali Hassan', assignmentId: '2', submittedAt: '2024-12-12', fileName: 'lab_report3.pdf', status: 'pending' },
  ]},
  { id: '3', title: 'Quiz 4', courseId: '3', courseName: 'Data Structures', description: 'Online quiz on trees and graphs', dueDate: '2024-12-20', totalMarks: 30, status: 'open', submissions: [] },
  { id: '4', title: 'Midterm Project', courseId: '4', courseName: 'Operating Systems', description: 'Implement a simple process scheduler', dueDate: '2024-12-22', totalMarks: 100, status: 'open', submissions: [] },
];

const initialMessages: Message[] = [
  { id: '1', fromId: '1', fromName: 'Prof. Fatima Shah', fromRole: 'teacher', toId: '3', toName: 'Ahmed Khan (Student)', subject: 'Assignment Feedback', content: 'Your project submission was excellent! Great work on the UI design.', timestamp: '2024-12-10T10:30:00', read: false },
  { id: '2', fromId: '3', fromName: 'Ahmed Khan (Student)', fromRole: 'student', toId: '1', toName: 'Prof. Fatima Shah', subject: 'Question about Assignment', content: 'I have a question about the database assignment requirements.', timestamp: '2024-12-09T14:20:00', read: true },
  { id: '3', fromId: '2', fromName: 'Dr. Ahmed Khan', fromRole: 'teacher', toId: '3', toName: 'Ahmed Khan (Student)', subject: 'Class Cancellation', content: 'Tomorrow\'s class is cancelled. Please check the updated schedule.', timestamp: '2024-12-08T09:00:00', read: true },
];

const initialAnnouncements: Announcement[] = [
  { id: '1', title: 'Final Exam Schedule Released', content: 'The final examination schedule for Fall 2024 has been released. Please check the academic calendar for details.', author: 'Admin Office', timestamp: '2024-12-10T08:00:00', priority: 'high' },
  { id: '2', title: 'Library Hours Extended', content: 'The university library will remain open until 10 PM during exam week.', author: 'Library Administration', timestamp: '2024-12-09T12:00:00', priority: 'medium' },
  { id: '3', title: 'New Course Registration Open', content: 'Registration for Spring 2025 courses is now open. Deadline: December 20, 2024.', author: 'Registrar Office', timestamp: '2024-12-08T10:00:00', priority: 'high' },
];

const initialAttendance: AttendanceRecord[] = [
  { id: '1', courseId: '1', studentId: '1', date: '2024-12-10', status: 'present' },
  { id: '2', courseId: '1', studentId: '2', date: '2024-12-10', status: 'present' },
  { id: '3', courseId: '1', studentId: '1', date: '2024-12-08', status: 'present' },
  { id: '4', courseId: '1', studentId: '2', date: '2024-12-08', status: 'late' },
  { id: '5', courseId: '2', studentId: '1', date: '2024-12-09', status: 'present' },
  { id: '6', courseId: '2', studentId: '1', date: '2024-12-07', status: 'absent' },
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(initialAttendance);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const showToast = useCallback((message: string, type: Toast['type']) => {
    const id = generateId();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Student Actions
  const addStudent = (student: Omit<Student, 'id'>) => {
    setStudents(prev => [...prev, { ...student, id: generateId() }]);
    showToast('Student added successfully!', 'success');
  };

  const updateStudent = (id: string, data: Partial<Student>) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
    showToast('Student updated successfully!', 'success');
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    showToast('Student deleted successfully!', 'success');
  };

  // Teacher Actions
  const addTeacher = (teacher: Omit<Teacher, 'id'>) => {
    setTeachers(prev => [...prev, { ...teacher, id: generateId() }]);
    showToast('Teacher added successfully!', 'success');
  };

  const updateTeacher = (id: string, data: Partial<Teacher>) => {
    setTeachers(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
    showToast('Teacher updated successfully!', 'success');
  };

  const deleteTeacher = (id: string) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
    showToast('Teacher deleted successfully!', 'success');
  };

  // Course Actions
  const addCourse = (course: Omit<Course, 'id'>) => {
    setCourses(prev => [...prev, { ...course, id: generateId() }]);
    showToast('Course added successfully!', 'success');
  };

  const updateCourse = (id: string, data: Partial<Course>) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
    showToast('Course updated successfully!', 'success');
  };

  const deleteCourse = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
    showToast('Course deleted successfully!', 'success');
  };

  const enrollInCourse = (courseId: string) => {
    setCourses(prev => prev.map(c => 
      c.id === courseId && c.students < c.maxStudents 
        ? { ...c, students: c.students + 1 } 
        : c
    ));
    showToast('Enrolled in course successfully!', 'success');
  };

  // Assignment Actions
  const addAssignment = (assignment: Omit<Assignment, 'id' | 'submissions'>) => {
    setAssignments(prev => [...prev, { ...assignment, id: generateId(), submissions: [] }]);
    showToast('Assignment created successfully!', 'success');
  };

  const submitAssignment = (assignmentId: string, submission: Omit<Submission, 'id'>) => {
    setAssignments(prev => prev.map(a => 
      a.id === assignmentId 
        ? { ...a, submissions: [...a.submissions, { ...submission, id: generateId() }] }
        : a
    ));
    showToast('Assignment submitted successfully!', 'success');
  };

  const gradeSubmission = (assignmentId: string, submissionId: string, grade: number, feedback: string) => {
    setAssignments(prev => prev.map(a => 
      a.id === assignmentId 
        ? { 
            ...a, 
            submissions: a.submissions.map(s => 
              s.id === submissionId 
                ? { ...s, grade, feedback, status: 'graded' as const }
                : s
            )
          }
        : a
    ));
    showToast('Submission graded successfully!', 'success');
  };

  // Message Actions
  const sendMessage = (message: Omit<Message, 'id' | 'timestamp' | 'read'>) => {
    setMessages(prev => [...prev, { 
      ...message, 
      id: generateId(), 
      timestamp: new Date().toISOString(),
      read: false 
    }]);
    showToast('Message sent successfully!', 'success');
  };

  const markMessageRead = (id: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
  };

  // Announcement Actions
  const addAnnouncement = (announcement: Omit<Announcement, 'id' | 'timestamp'>) => {
    setAnnouncements(prev => [...prev, { 
      ...announcement, 
      id: generateId(), 
      timestamp: new Date().toISOString() 
    }]);
    showToast('Announcement posted successfully!', 'success');
  };

  // Attendance Actions
  const markAttendance = (record: Omit<AttendanceRecord, 'id'>) => {
    const existingIndex = attendance.findIndex(
      a => a.courseId === record.courseId && a.studentId === record.studentId && a.date === record.date
    );
    
    if (existingIndex >= 0) {
      setAttendance(prev => prev.map((a, i) => i === existingIndex ? { ...a, status: record.status } : a));
    } else {
      setAttendance(prev => [...prev, { ...record, id: generateId() }]);
    }
    showToast('Attendance marked successfully!', 'success');
  };

  return (
    <DataContext.Provider value={{
      students,
      teachers,
      courses,
      assignments,
      messages,
      announcements,
      attendance,
      toasts,
      addStudent,
      updateStudent,
      deleteStudent,
      addTeacher,
      updateTeacher,
      deleteTeacher,
      addCourse,
      updateCourse,
      deleteCourse,
      enrollInCourse,
      addAssignment,
      submitAssignment,
      gradeSubmission,
      sendMessage,
      markMessageRead,
      addAnnouncement,
      markAttendance,
      showToast,
      removeToast,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
}
