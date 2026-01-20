import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useProgressStats } from '../hooks/useProgressStats';
import { Card, CardContent, CardHeader } from '../components/common';
import { BookOpen, Clock, Target, TrendingUp, Award, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const stats = useProgressStats();

  const progressData = [
    { name: '已完成', value: stats.completedCourses, color: '#10b981' },
    { name: '未完成', value: stats.totalCourses - stats.completedCourses, color: '#e5e7eb' }
  ];

  const weeklyData = [
    { day: '周一', hours: 2 },
    { day: '周二', hours: 3 },
    { day: '周三', hours: 1.5 },
    { day: '周四', hours: 4 },
    { day: '周五', hours: 2.5 },
    { day: '周六', hours: 5 },
    { day: '周日', hours: 3 }
  ];

  const COLORS = ['#10b981', '#e5e7eb'];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">学习进度</h1>
          <p className="text-gray-600">追踪你的学习成果和进度</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">已完成课程</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.completedCourses}/{stats.totalCourses}</p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">已完成课时</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.completedLessons}/{stats.totalLessons}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">学习时长</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalTime}h</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">正确率</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.averageScore}%</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold flex items-center">
                <Target className="w-5 h-5 mr-2 text-primary-600" />
                课程完成进度
              </h2>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={progressData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {progressData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 text-center">
                <p className="text-lg font-semibold">总体完成率: {stats.completionRate}%</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-primary-600" />
                本周学习时长
              </h2>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="hours" fill="#0ea5e9" name="学习时长(小时)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold">学习建议</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold mb-2 text-blue-900">保持学习节奏</h3>
                <p className="text-sm text-blue-700">建议每天学习1-2小时，保持学习的连续性和稳定性</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold mb-2 text-green-900">加强练习</h3>
                <p className="text-sm text-green-700">多做练习题，巩固所学知识，提升编程能力</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h3 className="font-semibold mb-2 text-purple-900">实战应用</h3>
                <p className="text-sm text-purple-700">尝试案例库中的项目，将理论知识应用到实际问题</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
