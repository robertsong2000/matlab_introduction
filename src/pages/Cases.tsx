import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Briefcase, Tag } from 'lucide-react';
import { Card, CardContent, Button, DifficultyBadge, Select } from '../components/common';
import { caseStudies } from '../data';

const Cases = () => {
  const [filter, setFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [domainFilter, setDomainFilter] = useState<'all' | 'scientific' | 'data-analysis' | 'signal-processing' | 'image-processing' | 'control-system' | 'machine-learning'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCases = caseStudies.filter(caseStudy => {
    const matchesDifficulty = filter === 'all' || caseStudy.difficulty === filter;
    const matchesDomain = domainFilter === 'all' || caseStudy.domain === domainFilter;
    const matchesSearch = caseStudy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         caseStudy.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         caseStudy.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDifficulty && matchesDomain && matchesSearch;
  });

  const difficultyOptions = [
    { value: 'all', label: '全部难度' },
    { value: 'beginner', label: '入门' },
    { value: 'intermediate', label: '进阶' },
    { value: 'advanced', label: '高级' }
  ];

  const domainOptions = [
    { value: 'all', label: '全部领域' },
    { value: 'scientific', label: '科学计算' },
    { value: 'data-analysis', label: '数据分析' },
    { value: 'signal-processing', label: '信号处理' },
    { value: 'image-processing', label: '图像处理' },
    { value: 'control-system', label: '控制系统' },
    { value: 'machine-learning', label: '机器学习' }
  ];

  const domainLabels = {
    'scientific': '科学计算',
    'data-analysis': '数据分析',
    'signal-processing': '信号处理',
    'image-processing': '图像处理',
    'control-system': '控制系统',
    'machine-learning': '机器学习'
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">实战案例库</h1>
          <p className="text-gray-600 mb-6">
            通过真实项目案例，掌握MATLAB在各领域的应用
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索案例..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div className="w-full sm:w-48">
              <Select
                options={difficultyOptions}
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
              />
            </div>
            <div className="w-full sm:w-48">
              <Select
                options={domainOptions}
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value as any)}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCases.map(caseStudy => (
            <Card key={caseStudy.id} className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <DifficultyBadge level={caseStudy.difficulty} />
                  <span className="text-sm text-gray-500">{domainLabels[caseStudy.domain]}</span>
                </div>

                <h3 className="text-xl font-semibold mb-2">{caseStudy.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{caseStudy.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {caseStudy.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="flex items-center text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>

                <Link to={`/cases/${caseStudy.id}`}>
                  <Button className="w-full">查看案例</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCases.length === 0 && (
          <div className="text-center py-12">
            <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">没有找到匹配的案例</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cases;
