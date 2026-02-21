import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { AdminDashboard } from '@/components/dashboard/AdminDashboard';
import { TeacherDashboard } from '@/components/dashboard/TeacherDashboard';
import { StudentDashboard } from '@/components/dashboard/StudentDashboard';
import { StudentsPage } from '@/components/pages/StudentsPage';
import { CoursesPage } from '@/components/pages/CoursesPage';
import { MessagesPage } from '@/components/pages/MessagesPage';
import { AssignmentsPage } from '@/components/pages/AssignmentsPage';
import { AttendancePage } from '@/components/pages/AttendancePage';
import { GradesPage } from '@/components/pages/GradesPage';
import { AnnouncementsPage } from '@/components/pages/AnnouncementsPage';
import { ProfilePage } from '@/components/pages/ProfilePage';
import { ToastContainer } from '@/components/ui/ToastContainer';

export function DashboardPage() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        switch (user?.role) {
          case 'admin':
            return <AdminDashboard />;
          case 'teacher':
            return <TeacherDashboard />;
          case 'student':
            return <StudentDashboard />;
          default:
            return null;
        }
      case 'students':
        return <StudentsPage />;
      case 'teachers':
        return <StudentsPage />; // Reuse with different data
      case 'courses':
        return <CoursesPage />;
      case 'messages':
        return <MessagesPage />;
      case 'assignments':
        return <AssignmentsPage />;
      case 'attendance':
        return <AttendancePage />;
      case 'grades':
        return <GradesPage />;
      case 'announcements':
        return <AnnouncementsPage />;
      case 'profile':
        return <ProfilePage />;
      case 'schedule':
        return <SchedulePage />;
      case 'materials':
        return <MaterialsPage />;
      case 'departments':
        return <DepartmentsPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return (
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mb-4">
                <span className="text-3xl text-white">📄</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">This section is coming soon!</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <ToastContainer />
      <div className="flex">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <div className="flex-1 min-h-screen flex flex-col">
          <Navbar onMenuClick={() => setSidebarOpen(true)} onNavigate={setActiveTab} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}

// Simple placeholder pages
function SchedulePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Schedule</h1>
      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 p-6">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-slate-500 dark:text-slate-400 py-2">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }, (_, i) => {
            const day = i - 6;
            const isToday = day === 15;
            const hasClass = [8, 10, 12, 15, 17, 19, 22, 24].includes(day);
            return (
              <div
                key={i}
                className={`aspect-square rounded-xl flex items-center justify-center text-sm transition-colors cursor-pointer ${
                  day < 1 || day > 31 ? 'text-slate-300 dark:text-slate-600' :
                  isToday ? 'bg-blue-500 text-white font-bold' :
                  hasClass ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
                  'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {day > 0 && day <= 31 ? day : ''}
              </div>
            );
          })}
        </div>
        <div className="mt-6 space-y-3">
          <h3 className="font-semibold text-slate-900 dark:text-white">Today's Classes</h3>
          {[
            { time: '10:00 AM', course: 'Web Development', room: 'Room 204' },
            { time: '2:00 PM', course: 'Database Systems', room: 'Lab 102' },
            { time: '4:00 PM', course: 'Data Structures', room: 'Room 301' },
          ].map((cls, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{cls.course}</p>
                <p className="text-sm text-slate-500">{cls.room}</p>
              </div>
              <span className="text-sm font-medium text-blue-600">{cls.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MaterialsPage() {
  const materials = [
    { id: 1, name: 'Chapter 1 - Introduction to Web Dev', type: 'PDF', course: 'Web Development', size: '2.4 MB', date: 'Dec 10, 2024' },
    { id: 2, name: 'SQL Basics Presentation', type: 'PPT', course: 'Database Systems', size: '5.1 MB', date: 'Dec 8, 2024' },
    { id: 3, name: 'Data Structures Notes', type: 'PDF', course: 'Data Structures', size: '1.8 MB', date: 'Dec 5, 2024' },
    { id: 4, name: 'JavaScript Cheatsheet', type: 'PDF', course: 'Web Development', size: '0.5 MB', date: 'Dec 3, 2024' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Course Materials</h1>
      <div className="grid gap-4">
        {materials.map(material => (
          <div key={material.id} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 p-4 flex items-center justify-between hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                material.type === 'PDF' ? 'bg-red-100 dark:bg-red-900/30 text-red-600' : 'bg-amber-100 dark:bg-amber-900/30 text-amber-600'
              }`}>
                {material.type}
              </div>
              <div>
                <h3 className="font-medium text-slate-900 dark:text-white">{material.name}</h3>
                <p className="text-sm text-slate-500">{material.course} • {material.size}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">{material.date}</p>
              <button className="text-blue-600 text-sm font-medium hover:underline">Download</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DepartmentsPage() {
  const departments = [
    { name: 'Computer Science', head: 'Dr. Abdul Qadir', students: 450, teachers: 25, courses: 18 },
    { name: 'Engineering', head: 'Prof. Fatima Shah', students: 380, teachers: 22, courses: 15 },
    { name: 'Business', head: 'Dr. Ahmed Khan', students: 320, teachers: 18, courses: 12 },
    { name: 'Arts', head: 'Prof. Sara Malik', students: 280, teachers: 15, courses: 10 },
    { name: 'Science', head: 'Dr. Ali Hassan', students: 350, teachers: 20, courses: 14 },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Departments</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {departments.map(dept => (
          <div key={dept.name} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold mb-4">
              {dept.name.charAt(0)}
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{dept.name}</h3>
            <p className="text-sm text-slate-500 mb-4">Head: {dept.head}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                <p className="text-lg font-bold text-blue-600">{dept.students}</p>
                <p className="text-xs text-slate-500">Students</p>
              </div>
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                <p className="text-lg font-bold text-emerald-600">{dept.teachers}</p>
                <p className="text-xs text-slate-500">Teachers</p>
              </div>
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                <p className="text-lg font-bold text-purple-600">{dept.courses}</p>
                <p className="text-xs text-slate-500">Courses</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Analytics Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: '3,003', change: '+12%', color: 'blue' },
          { label: 'Active Courses', value: '89', change: '+5%', color: 'emerald' },
          { label: 'Assignments', value: '234', change: '+18%', color: 'purple' },
          { label: 'Pass Rate', value: '92%', change: '+3%', color: 'amber' },
        ].map(stat => (
          <div key={stat.label} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 p-6">
            <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{stat.value}</p>
            <p className={`text-sm font-medium text-${stat.color}-600 mt-1`}>{stat.change} vs last month</p>
          </div>
        ))}
      </div>
      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Performance Overview</h3>
        <div className="h-64 flex items-center justify-center text-slate-400">
          Chart visualization would appear here with real data
        </div>
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
      
      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 p-6 space-y-6">
        <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
        {[
          { label: 'Email Notifications', desc: 'Receive email updates about your courses' },
          { label: 'Assignment Reminders', desc: 'Get notified about upcoming deadlines' },
          { label: 'Grade Updates', desc: 'Receive notifications when grades are posted' },
          { label: 'Announcements', desc: 'Get notified about new announcements' },
        ].map((setting, i) => (
          <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">{setting.label}</p>
              <p className="text-sm text-slate-500">{setting.desc}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
        ))}
      </div>

      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 p-6 space-y-6">
        <h3 className="font-semibold text-slate-900 dark:text-white">Privacy</h3>
        {[
          { label: 'Profile Visibility', desc: 'Control who can see your profile' },
          { label: 'Show Online Status', desc: 'Let others see when you\'re online' },
        ].map((setting, i) => (
          <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">{setting.label}</p>
              <p className="text-sm text-slate-500">{setting.desc}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
        ))}
      </div>

      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Danger Zone</h3>
        <button className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  );
}
