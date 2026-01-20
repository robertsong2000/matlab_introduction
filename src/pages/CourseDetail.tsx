import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, PlayCircle, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, Button, DifficultyBadge } from '../components/common';
import { courses } from '../data';

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const course = courses.find(c => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">课程未找到</h1>
          <Link to="/courses">
            <Button>返回课程列表</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/courses" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6">
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回课程列表
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <DifficultyBadge level={course.level} />
            <span className="text-sm text-gray-500 flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {course.duration}小时
            </span>
            <span className="text-sm text-gray-500">{course.category}</span>
          </div>
          
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <p className="text-xl text-gray-600 mb-6">{course.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-2xl font-bold">学习目标</h2>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {course.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-2xl font-bold">知识点</h2>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2 text-primary-600">核心要点</h3>
                    <ul className="space-y-2">
                      {course.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start">
                          <span className="w-2 h-2 bg-primary-600 rounded-full mr-2 mt-2 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-red-600">重难点</h3>
                    <ul className="space-y-2">
                      {course.difficulties.map((difficulty, index) => (
                        <li key={index} className="flex items-start">
                          <span className="w-2 h-2 bg-red-600 rounded-full mr-2 mt-2 flex-shrink-0" />
                          <span>{difficulty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {course.prerequisites && course.prerequisites.length > 0 && (
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-bold">前置知识</h2>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {course.prerequisites.map((prereq, index) => (
                      <li key={index} className="flex items-start">
                        <BookOpen className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span>{prereq}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <h2 className="text-2xl font-bold">课程目录</h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {course.lessons.map((lesson, index) => (
                    <Link
                      key={lesson.id}
                      to={`/courses/${course.id}/lessons/${lesson.id}`}
                      className="block p-4 rounded-lg border border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-all"
                    >
                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-semibold">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{lesson.title}</h3>
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                            {lesson.description}
                          </p>
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock className="w-3 h-3 mr-1" />
                            {lesson.duration}小时
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <Button className="w-full" size="lg">
                    <PlayCircle className="w-5 h-5 mr-2" />
                    开始学习
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
