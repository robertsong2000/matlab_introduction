import { useState } from 'react';
import { Search, PenTool, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, Button, Badge, Select, Modal } from '../components/common';
import { exercises } from '../data';

const Practice = () => {
  const [filter, setFilter] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'multiple-choice' | 'fill-blank' | 'programming'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExercise, setSelectedExercise] = useState<typeof exercises[0] | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const filteredExercises = exercises.filter(exercise => {
    const matchesDifficulty = filter === 'all' || exercise.difficulty === filter;
    const matchesType = typeFilter === 'all' || exercise.type === typeFilter;
    const matchesSearch = exercise.question.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDifficulty && matchesType && matchesSearch;
  });

  const difficultyOptions = [
    { value: 'all', label: '全部难度' },
    { value: 'easy', label: '简单' },
    { value: 'medium', label: '中等' },
    { value: 'hard', label: '困难' }
  ];

  const typeOptions = [
    { value: 'all', label: '全部类型' },
    { value: 'multiple-choice', label: '选择题' },
    { value: 'fill-blank', label: '填空题' },
    { value: 'programming', label: '编程题' }
  ];

  const typeLabels = {
    'multiple-choice': '选择题',
    'fill-blank': '填空题',
    'programming': '编程题'
  };

  const difficultyColors = {
    'easy': 'bg-green-100 text-green-800',
    'medium': 'bg-yellow-100 text-yellow-800',
    'hard': 'bg-red-100 text-red-800'
  };

  const difficultyLabels = {
    'easy': '简单',
    'medium': '中等',
    'hard': '困难'
  };

  const handleExerciseClick = (exercise: typeof exercises[0]) => {
    setSelectedExercise(exercise);
    setUserAnswers({});
    setShowResult(false);
    setIsCorrect(false);
  };

  const handleSubmit = () => {
    if (!selectedExercise) return;
    
    let correct = false;
    const userAnswer = userAnswers[selectedExercise.id];

    if (selectedExercise.type === 'multiple-choice') {
      correct = userAnswer === selectedExercise.correctAnswer;
    } else if (selectedExercise.type === 'fill-blank') {
      correct = userAnswer.toLowerCase() === selectedExercise.correctAnswer.toString().toLowerCase();
    } else if (selectedExercise.type === 'programming') {
      correct = userAnswer.trim() === selectedExercise.correctAnswer.toString().trim();
    }

    setIsCorrect(correct);
    setShowResult(true);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">练习题库</h1>
          <p className="text-gray-600 mb-6">
            通过练习巩固所学知识，提升编程能力
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索题目..."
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
                options={typeOptions}
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as any)}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map(exercise => (
            <Card key={exercise.id} className="hover:shadow-xl transition-shadow cursor-pointer" onClick={() => handleExerciseClick(exercise)}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge className={difficultyColors[exercise.difficulty]}>
                    {difficultyLabels[exercise.difficulty]}
                  </Badge>
                  <span className="text-sm text-gray-500">{typeLabels[exercise.type]}</span>
                </div>

                <h3 className="text-lg font-semibold mb-2 line-clamp-2">{exercise.question}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {exercise.explanation}
                </p>

                <div className="flex items-center text-sm text-gray-500">
                  <PenTool className="w-4 h-4 mr-1" />
                  点击开始练习
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredExercises.length === 0 && (
          <div className="text-center py-12">
            <PenTool className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">没有找到匹配的练习题</p>
          </div>
        )}
      </div>

      {selectedExercise && (
        <Modal
          isOpen={!!selectedExercise}
          onClose={() => setSelectedExercise(null)}
          title="练习题"
          size="lg"
        >
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge className={difficultyColors[selectedExercise.difficulty]}>
                  {difficultyLabels[selectedExercise.difficulty]}
                </Badge>
                <span className="text-sm text-gray-500">{typeLabels[selectedExercise.type]}</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">{selectedExercise.question}</h3>
            </div>

            {selectedExercise.type === 'multiple-choice' && selectedExercise.options && (
              <div className="space-y-3">
                {selectedExercise.options.map((option, index) => (
                  <label
                    key={index}
                    className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      userAnswers[selectedExercise.id] === option
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="answer"
                      value={option}
                      checked={userAnswers[selectedExercise.id] === option}
                      onChange={(e) => setUserAnswers({ ...userAnswers, [selectedExercise.id]: e.target.value })}
                      className="mr-3"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}

            {(selectedExercise.type === 'fill-blank' || selectedExercise.type === 'programming') && (
              <div>
                <textarea
                  value={userAnswers[selectedExercise.id] || ''}
                  onChange={(e) => setUserAnswers({ ...userAnswers, [selectedExercise.id]: e.target.value })}
                  placeholder="请输入你的答案..."
                  className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none font-mono text-sm resize-none"
                />
              </div>
            )}

            {showResult && (
              <div className={`p-4 rounded-lg ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                <div className="flex items-center mb-2">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 mr-2" />
                  )}
                  <span className={`font-semibold ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                    {isCorrect ? '回答正确！' : '回答错误'}
                  </span>
                </div>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">解析：</span>
                  {selectedExercise.explanation}
                </p>
              </div>
            )}

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setSelectedExercise(null)}>
                关闭
              </Button>
              {!showResult && (
                <Button onClick={handleSubmit}>
                  提交答案
                </Button>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Practice;
