import { useState } from 'react';
import { StatsCard } from './StatsCard';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { BookOpen, Users, ClipboardList, Award, Plus, Upload, Calendar, Clock, FileText, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const coursePerformance = [
  { course: 'Web Dev', avg: 78 },
  { course: 'Database', avg: 82 },
  { course: 'Algorithms', avg: 75 },
  { course: 'Networks', avg: 88 },
  { course: 'AI', avg: 71 },
];

const attendanceData = [
  { week: 'W1', attendance: 92 },
  { week: 'W2', attendance: 88 },
  { week: 'W3', attendance: 95 },
  { week: 'W4', attendance: 90 },
  { week: 'W5', attendance: 87 },
  { week: 'W6', attendance: 93 },
];

const myCourses = [
  { id: 1, name: 'Web Development', code: 'CS301', students: 45, progress: 68, schedule: 'Mon, Wed 10:00 AM' },
  { id: 2, name: 'Database Systems', code: 'CS302', students: 38, progress: 72, schedule: 'Tue, Thu 2:00 PM' },
  { id: 3, name: 'Data Structures', code: 'CS201', students: 52, progress: 85, schedule: 'Mon, Fri 11:00 AM' },
];

const pendingAssignments = [
  { id: 1, title: 'Project Phase 1', course: 'Web Development', submissions: 38, total: 45, deadline: '2 days left' },
  { id: 2, title: 'Lab Report 3', course: 'Database Systems', submissions: 35, total: 38, deadline: '5 days left' },
  { id: 3, title: 'Quiz 4', course: 'Data Structures', submissions: 50, total: 52, deadline: '1 week left' },
];

const recentSubmissions = [
  { id: 1, student: 'Ali Hassan', assignment: 'Project Phase 1', course: 'Web Dev', time: '10 min ago', status: 'pending' },
  { id: 2, student: 'Fatima Khan', assignment: 'Lab Report 3', course: 'Database', time: '25 min ago', status: 'pending' },
  { id: 3, student: 'Ahmed Shah', assignment: 'Quiz 4', course: 'Data Structures', time: '1 hour ago', status: 'graded' },
  { id: 4, student: 'Sara Malik', assignment: 'Project Phase 1', course: 'Web Dev', time: '2 hours ago', status: 'graded' },
];

export function TeacherDashboard() {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Teacher Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Welcome back, Prof. Fatima! Manage your courses and track student progress.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" size="sm" onClick={() => setShowUploadModal(true)}>
            <Upload className="w-4 h-4 mr-2" />
            Upload Material
          </Button>
          <Button size="sm" onClick={() => setShowAssignmentModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Assignment
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="My Courses"
          value="6"
          icon={BookOpen}
          color="blue"
        />
        <StatsCard
          title="Total Students"
          value="185"
          icon={Users}
          trend={{ value: 5, positive: true }}
          color="emerald"
        />
        <StatsCard
          title="Pending Reviews"
          value="23"
          icon={ClipboardList}
          color="amber"
        />
        <StatsCard
          title="Average Grade"
          value="B+"
          icon={Award}
          color="purple"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Performance */}
        <Card glass>
          <CardHeader>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Course Performance</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Average grades by course</p>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={coursePerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="course" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                  <Bar dataKey="avg" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Attendance Trend */}
        <Card glass>
          <CardHeader>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Attendance Trend</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Weekly attendance rate</p>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="week" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} domain={[80, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                  <Line type="monotone" dataKey="attendance" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Courses & Assignments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Courses */}
        <Card glass>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">My Courses</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myCourses.map((course) => (
                <div key={course.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-slate-900 dark:text-white">{course.name}</h4>
                        <Badge variant="info">{course.code}</Badge>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {course.students} students
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {course.schedule}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{course.progress}%</span>
                      <div className="w-16 h-2 bg-slate-200 dark:bg-slate-700 rounded-full mt-1 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Assignments */}
        <Card glass>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Pending Reviews</h3>
              <Badge variant="warning">{pendingAssignments.length} pending</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingAssignments.map((assignment) => (
                <div key={assignment.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">{assignment.title}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{assignment.course}</p>
                    </div>
                    <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">{assignment.deadline}</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-500 dark:text-slate-400">Submissions</span>
                      <span className="font-medium text-slate-900 dark:text-white">{assignment.submissions}/{assignment.total}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                        style={{ width: `${(assignment.submissions / assignment.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Submissions */}
      <Card glass>
        <CardHeader>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Submissions</h3>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="text-left text-xs font-medium text-slate-500 dark:text-slate-400 px-6 py-3">Student</th>
                  <th className="text-left text-xs font-medium text-slate-500 dark:text-slate-400 px-6 py-3">Assignment</th>
                  <th className="text-left text-xs font-medium text-slate-500 dark:text-slate-400 px-6 py-3">Course</th>
                  <th className="text-left text-xs font-medium text-slate-500 dark:text-slate-400 px-6 py-3">Time</th>
                  <th className="text-left text-xs font-medium text-slate-500 dark:text-slate-400 px-6 py-3">Status</th>
                  <th className="text-left text-xs font-medium text-slate-500 dark:text-slate-400 px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {recentSubmissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white text-xs font-medium">
                          {sub.student.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{sub.student}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-sm text-slate-600 dark:text-slate-300">{sub.assignment}</td>
                    <td className="px-6 py-3 text-sm text-slate-600 dark:text-slate-300">{sub.course}</td>
                    <td className="px-6 py-3 text-sm text-slate-500 dark:text-slate-400">{sub.time}</td>
                    <td className="px-6 py-3">
                      <Badge variant={sub.status === 'graded' ? 'success' : 'warning'}>
                        {sub.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-3">
                      <Button variant="ghost" size="sm">
                        {sub.status === 'graded' ? 'View' : 'Grade'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Upload Material Modal */}
      <Modal isOpen={showUploadModal} onClose={() => setShowUploadModal(false)} title="Upload Course Material">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Select Course
            </label>
            <select className="w-full rounded-xl border bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20">
              <option>Web Development - CS301</option>
              <option>Database Systems - CS302</option>
              <option>Data Structures - CS201</option>
            </select>
          </div>
          <Input label="Material Title" placeholder="Enter title" />
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Upload File
            </label>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
              <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <p className="text-sm text-slate-600 dark:text-slate-300">Drag & drop files here or click to browse</p>
              <p className="text-xs text-slate-400 mt-1">PDF, DOC, PPT up to 50MB</p>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="secondary" className="flex-1" onClick={() => setShowUploadModal(false)}>
              Cancel
            </Button>
            <Button className="flex-1">
              <FileText className="w-4 h-4 mr-2" />
              Upload
            </Button>
          </div>
        </div>
      </Modal>

      {/* New Assignment Modal */}
      <Modal isOpen={showAssignmentModal} onClose={() => setShowAssignmentModal(false)} title="Create New Assignment" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Select Course
              </label>
              <select className="w-full rounded-xl border bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                <option>Web Development - CS301</option>
                <option>Database Systems - CS302</option>
                <option>Data Structures - CS201</option>
              </select>
            </div>
            <Input label="Due Date" type="datetime-local" />
          </div>
          <Input label="Assignment Title" placeholder="Enter assignment title" />
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Description
            </label>
            <textarea
              rows={4}
              className="w-full rounded-xl border bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
              placeholder="Enter assignment instructions..."
            />
          </div>
          <Input label="Total Marks" type="number" placeholder="100" />
          <div className="flex gap-3 pt-4">
            <Button variant="secondary" className="flex-1" onClick={() => setShowAssignmentModal(false)}>
              Cancel
            </Button>
            <Button className="flex-1">
              <CheckCircle className="w-4 h-4 mr-2" />
              Create Assignment
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
