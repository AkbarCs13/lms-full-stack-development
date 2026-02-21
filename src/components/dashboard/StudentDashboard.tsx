import { useState } from 'react';
import { StatsCard } from './StatsCard';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { BookOpen, Award, Calendar, Clock, FileText, Upload, CheckCircle, AlertCircle, Play, Star } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';

const gradeData = [
  { month: 'Jan', grade: 75 },
  { month: 'Feb', grade: 78 },
  { month: 'Mar', grade: 82 },
  { month: 'Apr', grade: 79 },
  { month: 'May', grade: 85 },
  { month: 'Jun', grade: 88 },
];

const attendanceChart = [
  { name: 'Attendance', value: 92, fill: '#10B981' },
];

const myCourses = [
  { id: 1, name: 'Web Development', code: 'CS301', instructor: 'Prof. Fatima Shah', progress: 68, grade: 'A-', color: 'from-blue-500 to-indigo-500' },
  { id: 2, name: 'Database Systems', code: 'CS302', instructor: 'Dr. Ahmed Khan', progress: 72, grade: 'B+', color: 'from-emerald-500 to-teal-500' },
  { id: 3, name: 'Data Structures', code: 'CS201', instructor: 'Prof. Ali Hassan', progress: 85, grade: 'A', color: 'from-purple-500 to-pink-500' },
  { id: 4, name: 'Operating Systems', code: 'CS303', instructor: 'Dr. Sara Malik', progress: 55, grade: 'B', color: 'from-amber-500 to-orange-500' },
];

const upcomingAssignments = [
  { id: 1, title: 'Project Phase 2', course: 'Web Development', dueDate: 'Dec 15, 2024', daysLeft: 3, status: 'pending' },
  { id: 2, title: 'Lab Report 4', course: 'Database Systems', dueDate: 'Dec 18, 2024', daysLeft: 6, status: 'pending' },
  { id: 3, title: 'Quiz 5', course: 'Data Structures', dueDate: 'Dec 20, 2024', daysLeft: 8, status: 'pending' },
  { id: 4, title: 'Midterm Project', course: 'Operating Systems', dueDate: 'Dec 22, 2024', daysLeft: 10, status: 'pending' },
];

const recentGrades = [
  { id: 1, assignment: 'Project Phase 1', course: 'Web Development', grade: 'A', score: '92/100', date: 'Dec 5, 2024' },
  { id: 2, assignment: 'Lab Report 3', course: 'Database Systems', grade: 'A-', score: '88/100', date: 'Dec 3, 2024' },
  { id: 3, assignment: 'Quiz 4', course: 'Data Structures', grade: 'B+', score: '85/100', date: 'Nov 30, 2024' },
  { id: 4, assignment: 'Assignment 2', course: 'Operating Systems', grade: 'B', score: '80/100', date: 'Nov 28, 2024' },
];

const schedule = [
  { id: 1, course: 'Web Development', time: '10:00 AM - 11:30 AM', room: 'Room 204', type: 'Lecture' },
  { id: 2, course: 'Database Systems', time: '2:00 PM - 3:30 PM', room: 'Lab 102', type: 'Lab' },
  { id: 3, course: 'Data Structures', time: '4:00 PM - 5:00 PM', room: 'Room 301', type: 'Tutorial' },
];

export function StudentDashboard() {
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<typeof upcomingAssignments[0] | null>(null);

  const handleSubmit = (assignment: typeof upcomingAssignments[0]) => {
    setSelectedAssignment(assignment);
    setShowSubmitModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Student Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Welcome back, Ahmed! Keep up the great work on your courses.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
          <Star className="w-5 h-5 text-amber-500" />
          <span className="text-sm font-medium text-amber-600 dark:text-amber-400">GPA: 3.65</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Enrolled Courses"
          value="6"
          icon={BookOpen}
          color="blue"
        />
        <StatsCard
          title="Pending Assignments"
          value="4"
          icon={FileText}
          color="amber"
        />
        <StatsCard
          title="Average Grade"
          value="A-"
          icon={Award}
          color="emerald"
        />
        <StatsCard
          title="Attendance Rate"
          value="92%"
          icon={Calendar}
          color="purple"
        />
      </div>

      {/* Charts & Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grade Progress */}
        <Card glass className="lg:col-span-2">
          <CardHeader>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Grade Progress</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Your academic performance over time</p>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={gradeData}>
                  <defs>
                    <linearGradient id="colorGrade" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} domain={[60, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="grade"
                    stroke="#10B981"
                    strokeWidth={2}
                    fill="url(#colorGrade)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card glass>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Today's Schedule</h3>
              <Badge variant="info">3 classes</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {schedule.map((item) => (
                <div key={item.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border-l-4 border-blue-500">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white text-sm">{item.course}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.room}</p>
                    </div>
                    <Badge variant={item.type === 'Lab' ? 'success' : item.type === 'Tutorial' ? 'warning' : 'info'}>
                      {item.type}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-xs text-slate-600 dark:text-slate-300">
                    <Clock className="w-3 h-3" />
                    {item.time}
                  </div>
                </div>
              ))}
            </div>
            {/* Attendance Radial */}
            <div className="mt-6 flex items-center justify-center">
              <div className="relative w-32 h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" data={attendanceChart} startAngle={90} endAngle={-270}>
                    <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#E2E8F0' }} />
                  </RadialBarChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">92%</span>
                  <span className="text-xs text-slate-500">Attendance</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Courses Grid */}
      <Card glass>
        <CardHeader>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">My Courses</h3>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {myCourses.map((course) => (
              <div
                key={course.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:shadow-lg transition-all duration-300 cursor-pointer group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-slate-900 dark:text-white">{course.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{course.code} • {course.instructor}</p>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-500">Progress</span>
                    <span className="font-medium text-slate-900 dark:text-white">{course.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${course.color} rounded-full transition-all duration-500`}
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <Badge variant="success">{course.grade}</Badge>
                  <Button variant="ghost" size="sm">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Assignments & Grades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Assignments */}
        <Card glass>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Upcoming Assignments</h3>
              <Badge variant="warning">{upcomingAssignments.length} pending</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingAssignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-slate-900 dark:text-white">{assignment.title}</h4>
                        {assignment.daysLeft <= 3 && (
                          <AlertCircle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{assignment.course}</p>
                      <div className="flex items-center gap-1 mt-2 text-xs">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span className={assignment.daysLeft <= 3 ? 'text-red-500 font-medium' : 'text-slate-500'}>
                          {assignment.daysLeft} days left
                        </span>
                        <span className="text-slate-400">• {assignment.dueDate}</span>
                      </div>
                    </div>
                    <Button size="sm" onClick={() => handleSubmit(assignment)}>
                      <Upload className="w-4 h-4 mr-1" />
                      Submit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Grades */}
        <Card glass>
          <CardHeader>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Grades</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentGrades.map((grade) => (
                <div
                  key={grade.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${
                      grade.grade.startsWith('A') ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' :
                      grade.grade.startsWith('B') ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' :
                      'bg-amber-100 dark:bg-amber-900/30 text-amber-600'
                    }`}>
                      {grade.grade}
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">{grade.assignment}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{grade.course}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900 dark:text-white">{grade.score}</p>
                    <p className="text-xs text-slate-500">{grade.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Submit Assignment Modal */}
      <Modal isOpen={showSubmitModal} onClose={() => setShowSubmitModal(false)} title="Submit Assignment">
        <div className="space-y-4">
          {selectedAssignment && (
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
              <h4 className="font-medium text-slate-900 dark:text-white">{selectedAssignment.title}</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">{selectedAssignment.course}</p>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">Due: {selectedAssignment.dueDate}</p>
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Upload Your Work
            </label>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
              <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <p className="text-sm text-slate-600 dark:text-slate-300">Drag & drop files here or click to browse</p>
              <p className="text-xs text-slate-400 mt-1">PDF, DOC, ZIP up to 25MB</p>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Comments (Optional)
            </label>
            <textarea
              rows={3}
              className="w-full rounded-xl border bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
              placeholder="Add any comments for your instructor..."
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="secondary" className="flex-1" onClick={() => setShowSubmitModal(false)}>
              Cancel
            </Button>
            <Button className="flex-1">
              <CheckCircle className="w-4 h-4 mr-2" />
              Submit Assignment
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
