import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Lightbulb, Code2, Link2, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, Button, Badge } from '../components/common';
import { concepts } from '../data';
import Editor from '@monaco-editor/react';

const ConceptDetail = () => {
  const { id } = useParams<{ id: string }>();
  const concept = concepts.find(c => c.id === id);
  const [activeExample, setActiveExample] = useState(0);

  if (!concept) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Lightbulb className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-4">概念未找到</h1>
          <Link to="/concepts">
            <Button>返回概念列表</Button>
          </Link>
        </div>
      </div>
    );
  }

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
        <Link to="/concepts" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6">
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回概念列表
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Badge className={difficultyColors[concept.difficulty]}>
              {difficultyLabels[concept.difficulty]}
            </Badge>
            <span className="text-sm text-gray-500">{concept.category}</span>
          </div>
          
          <h1 className="text-4xl font-bold mb-4">{concept.title}</h1>
          <p className="text-xl text-gray-600 mb-6">{concept.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-2xl font-bold flex items-center">
                  <BookOpen className="w-6 h-6 mr-2 text-primary-600" />
                  概念解析
                </h2>
              </CardHeader>
              <CardContent>
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed">{concept.content}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-2xl font-bold flex items-center">
                  <Code2 className="w-6 h-6 mr-2 text-primary-600" />
                  代码示例
                </h2>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex space-x-2">
                    {concept.examples.map((example, index) => (
                      <button
                        key={example.id}
                        onClick={() => setActiveExample(index)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          activeExample === index
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        示例 {index + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {concept.examples[activeExample] && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">{concept.examples[activeExample].title}</h3>
                      <p className="text-gray-600 mb-4">{concept.examples[activeExample].explanation}</p>
                    </div>
                    <div className="bg-gray-900 rounded-lg overflow-hidden">
                      <Editor
                        height="300px"
                        defaultLanguage="matlab"
                        theme="vs-dark"
                        value={concept.examples[activeExample].code}
                        options={{
                          readOnly: true,
                          minimap: { enabled: false },
                          fontSize: 14,
                          lineNumbers: 'on',
                          scrollBeyondLastLine: false,
                          automaticLayout: true
                        }}
                      />
                    </div>
                    {concept.examples[activeExample].output && (
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2 text-sm text-gray-700">输出结果:</h4>
                        <pre className="text-sm text-gray-600 whitespace-pre-wrap font-mono">
                          {concept.examples[activeExample].output}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {concept.relatedConcepts.length > 0 && (
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-bold flex items-center">
                    <Link2 className="w-6 h-6 mr-2 text-primary-600" />
                    相关概念
                  </h2>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {concept.relatedConcepts.map(relatedId => {
                      const relatedConcept = concepts.find(c => c.id === relatedId);
                      if (!relatedConcept) return null;
                      return (
                        <Link
                          key={relatedId}
                          to={`/concepts/${relatedId}`}
                          className="p-4 rounded-lg border border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-all"
                        >
                          <h3 className="font-semibold mb-1">{relatedConcept.title}</h3>
                          <p className="text-sm text-gray-600 line-clamp-2">{relatedConcept.description}</p>
                        </Link>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">快速导航</h3>
                <div className="space-y-2">
                  <a href="#concept" className="block p-3 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="font-medium">概念解析</div>
                    <div className="text-sm text-gray-500">深入理解核心概念</div>
                  </a>
                  <a href="#examples" className="block p-3 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="font-medium">代码示例</div>
                    <div className="text-sm text-gray-500">实际应用演示</div>
                  </a>
                  <a href="#related" className="block p-3 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="font-medium">相关概念</div>
                    <div className="text-sm text-gray-500">扩展学习资源</div>
                  </a>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="font-semibold mb-4">学习建议</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• 仔细阅读概念解析</li>
                    <li>• 运行代码示例</li>
                    <li>• 尝试修改代码</li>
                    <li>• 查看相关概念</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConceptDetail;
