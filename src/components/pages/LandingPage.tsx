import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { UserRole } from '@/types';
import {
  GraduationCap, Users, BookOpen, Award, Shield, Zap, Globe, ChevronRight,
  Moon, Sun, Github, Linkedin, Mail, Phone, MapPin, Star, CheckCircle
} from 'lucide-react';

export function LandingPage() {
  const { login } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const handleDemoLogin = (role: UserRole) => {
    login(role);
  };

  const features = [
    { icon: Shield, title: 'Secure Authentication', description: 'JWT-based secure login with role-based access control', color: 'from-blue-500 to-indigo-500' },
    { icon: BookOpen, title: 'Course Management', description: 'Complete CRUD operations for courses, materials, and assignments', color: 'from-emerald-500 to-teal-500' },
    { icon: Users, title: 'Role-Based Dashboards', description: 'Dedicated dashboards for Admins, Teachers, and Students', color: 'from-purple-500 to-pink-500' },
    { icon: Zap, title: 'Real-time Notifications', description: 'Instant updates on grades, assignments, and announcements', color: 'from-amber-500 to-orange-500' },
    { icon: Award, title: 'Grade Analytics', description: 'Interactive charts and performance tracking', color: 'from-rose-500 to-red-500' },
    { icon: Globe, title: 'Responsive Design', description: 'Mobile-first design that works on all devices', color: 'from-cyan-500 to-blue-500' },
  ];

  const techStack = [
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express.js', category: 'Backend' },
    { name: 'MySQL', category: 'Database' },
    { name: 'JWT', category: 'Security' },
    { name: 'Bootstrap 5', category: 'Frontend' },
    { name: 'Chart.js', category: 'Frontend' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-slate-900 dark:text-white text-sm">University of Sindh</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">Learning Management System</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-slate-600" />}
              </button>
              <Button onClick={() => handleDemoLogin('student')}>
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute top-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-emerald-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
              <Star className="w-4 h-4" />
              Enterprise-Level Full-Stack Application
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
              University of Sindh
              <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Learning Management System
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              A comprehensive, scalable, and secure platform for managing courses, assignments, 
              grades, and communication between students, teachers, and administrators.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" onClick={() => handleDemoLogin('admin')}>
                <Shield className="w-5 h-5 mr-2" />
                Admin Demo
              </Button>
              <Button size="lg" variant="secondary" onClick={() => handleDemoLogin('teacher')}>
                <Users className="w-5 h-5 mr-2" />
                Teacher Demo
              </Button>
              <Button size="lg" variant="outline" onClick={() => handleDemoLogin('student')}>
                <GraduationCap className="w-5 h-5 mr-2" />
                Student Demo
              </Button>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-slate-950 via-transparent to-transparent z-10 pointer-events-none" />
            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 shadow-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-100/80 dark:bg-slate-900/80 border-b border-slate-200/50 dark:border-slate-700/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-xs text-slate-500 dark:text-slate-400">usindh-lms.edu.pk/dashboard</span>
                </div>
              </div>
              <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Students', value: '2,847', color: 'blue' },
                  { label: 'Active Courses', value: '89', color: 'emerald' },
                  { label: 'Teachers', value: '156', color: 'purple' },
                  { label: 'Departments', value: '12', color: 'amber' },
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50">
                    <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Enterprise-Level Features
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              Built with modern technologies and best practices for scalability, security, and performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="group p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Technology Stack
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              Full-stack JavaScript development with industry-standard tools and frameworks.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-5 py-3 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-xl border border-white/20 dark:border-slate-700/50"
              >
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{tech.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{tech.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Experience the Demo
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Explore the full functionality with role-based demo accounts.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => handleDemoLogin('admin')}
              className="bg-white text-blue-600 hover:bg-blue-50"
            >
              Login as Admin
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => handleDemoLogin('teacher')}
              className="bg-white/20 text-white border-white/30 hover:bg-white/30"
            >
              Login as Teacher
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => handleDemoLogin('student')}
              className="bg-white/20 text-white border-white/30 hover:bg-white/30"
            >
              Login as Student
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Developer Section */}
      <section className="py-20 bg-white/50 dark:bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Developed By
            </h2>
          </div>

          <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                AA
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Akbar Ali</h3>
                <p className="text-lg text-blue-600 dark:text-blue-400 font-medium">Front-End & Full-Stack JavaScript Developer</p>
                <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-4 text-sm text-slate-600 dark:text-slate-300">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    Hyderabad
                  </span>
                  <span className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-400" />
                    03100477555
                  </span>
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-400" />
                    akberr44@gmail.com
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-3">
                  <a
                    href="https://www.linkedin.com/in/akbar-ali-632705338/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/AkbarCs13"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 dark:bg-slate-700 text-white rounded-xl hover:bg-slate-900 dark:hover:bg-slate-600 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">What This Project Demonstrates</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Full-Stack JavaScript Development',
                  'Secure Authentication & Authorization',
                  'REST API Design',
                  'Database Optimization',
                  'Modern UI/UX Engineering',
                  'Scalable MVC Architecture',
                  'Enterprise Application Development'
                ].map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-sm text-slate-700 dark:text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                University of Sindh LMS © 2024
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-500 flex items-center gap-1">
              Developed with <span className="text-red-500">❤</span> by <span className="font-semibold text-slate-700 dark:text-slate-300">Akbar Ali 💎</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
