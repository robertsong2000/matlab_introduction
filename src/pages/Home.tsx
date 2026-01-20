import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code, Briefcase, Clock } from 'lucide-react';
import { Card, CardContent, Button, DifficultyBadge } from '../components/common';
import { courses, caseStudies, exercises } from '../data';

const Home = () => {
  const featuredCourses = courses.slice(0, 3);
  const featuredCases = caseStudies.slice(0, 3);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              掌握MATLAB编程技能
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              从零基础到高级应用，系统化学习MATLAB
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/courses">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                  开始学习
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/editor">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  体验代码编辑器
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">为什么选择我们</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">系统化课程</h3>
              <p className="text-gray-600">从入门到高级，5个难度层级的完整课程体系</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">在线编程</h3>
              <p className="text-gray-600">内置代码编辑器，支持实时运行和调试</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">实战案例</h3>
              <p className="text-gray-600">6大领域的真实项目案例，学以致用</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">热门课程</h2>
            <Link to="/courses" className="text-primary-600 hover:text-primary-700 font-medium flex items-center">
              查看全部
              <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCourses.map(course => (
              <Card key={course.id} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <DifficultyBadge level={course.level} />
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {course.duration}小时
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{course.lessons.length}课时</span>
                    <Link to={`/courses/${course.id}`}>
                      <Button size="sm">开始学习</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">实战案例</h2>
            <Link to="/cases" className="text-primary-600 hover:text-primary-700 font-medium flex items-center">
              查看全部
              <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCases.map(caseStudy => (
              <Card key={caseStudy.id} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <DifficultyBadge level={caseStudy.difficulty} />
                    <span className="text-sm text-gray-500">{caseStudy.domain}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{caseStudy.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{caseStudy.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {caseStudy.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-8">开始你的MATLAB学习之旅</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">5</div>
                <div className="text-primary-100">难度层级</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">{courses.length}</div>
                <div className="text-primary-100">精品课程</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">{caseStudies.length}</div>
                <div className="text-primary-100">实战案例</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">{exercises.length}</div>
                <div className="text-primary-100">练习题目</div>
              </div>
            </div>
            <Link to="/courses">
              <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                立即开始
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">学习路径</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {courses.map((course, index) => (
              <div key={course.id} className="relative">
                <Card className="h-full">
                  <CardContent className="p-4 text-center">
                    <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                      {index + 1}
                    </div>
                    <h3 className="font-semibold mb-1">{course.title}</h3>
                    <p className="text-xs text-gray-500">{course.duration}小时</p>
                  </CardContent>
                </Card>
                {index < courses.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 text-primary-600">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
