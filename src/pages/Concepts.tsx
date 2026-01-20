import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Lightbulb, ArrowRight } from 'lucide-react';
import { Card, CardContent, Button, Badge, Select } from '../components/common';
import { concepts } from '../data';

const Concepts = () => {
  const [filter, setFilter] = useState<'all' | 'basic' | 'intermediate' | 'advanced'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConcepts = concepts.filter(concept => {
    const matchesFilter = filter === 'all' || concept.difficulty === filter;
    const matchesSearch = concept.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         concept.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const difficultyOptions = [
    { value: 'all', label: '全部难度' },
    { value: 'basic', label: '基础' },
    { value: 'intermediate', label: '中级' },
    { value: 'advanced', label: '高级' }
  ];

  const difficultyLabels = {
    basic: '基础',
    intermediate: '中级',
    advanced: '高级'
  };

  const difficultyColors = {
    basic: 'bg-green-100 text-green-800',
    intermediate: 'bg-blue-100 text-blue-800',
    advanced: 'bg-purple-100 text-purple-800'
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">原理讲解</h1>
          <p className="text-gray-600 mb-6">
            深入理解MATLAB的核心概念和原理，掌握编程思想
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索概念..."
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
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredConcepts.map(concept => (
            <Card key={concept.id} className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Lightbulb className="w-5 h-5 text-primary-600" />
                    <span className="text-sm text-gray-500">{concept.category}</span>
                  </div>
                  <Badge className={difficultyColors[concept.difficulty]}>
                    {difficultyLabels[concept.difficulty]}
                  </Badge>
                </div>

                <h3 className="text-xl font-semibold mb-2">{concept.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{concept.description}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{concept.examples.length} 个示例</span>
                  <span>{concept.relatedConcepts.length} 个关联概念</span>
                </div>

                <Link to={`/concepts/${concept.id}`}>
                  <Button className="w-full">
                    查看详情
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredConcepts.length === 0 && (
          <div className="text-center py-12">
            <Lightbulb className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">没有找到匹配的概念</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Concepts;
