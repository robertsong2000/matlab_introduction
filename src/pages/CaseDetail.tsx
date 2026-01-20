import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Briefcase, Play, Download, Code2, FileText, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, Button, DifficultyBadge, Tabs } from '../components/common';
import { caseStudies } from '../data';
import Editor from '@monaco-editor/react';
import { executeMatlabCode } from '../utils/matlabParser';

const CaseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const caseStudy = caseStudies.find(c => c.id === id);
  const [activeTab, setActiveTab] = useState('solution');
  const [output, setOutput] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);

  const handleRunCode = () => {
    if (!caseStudy) return;
    setIsExecuting(true);
    const result = executeMatlabCode(caseStudy.code);
    
    setTimeout(() => {
      if (result.success) {
        setOutput(result.output || '代码执行成功');
      } else {
        setOutput(`错误:\n${result.error}`);
      }
      setIsExecuting(false);
    }, 500);
  };

  const handleDownloadCode = () => {
    if (!caseStudy) return;
    const blob = new Blob([caseStudy.code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${caseStudy.title}.m`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const domainLabels = {
    'scientific': '科学计算',
    'data-analysis': '数据分析',
    'signal-processing': '信号处理',
    'image-processing': '图像处理',
    'control-system': '控制系统',
    'machine-learning': '机器学习'
  };

  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-4">案例未找到</h1>
          <Link to="/cases">
            <Button>返回案例列表</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/cases" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6">
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回案例列表
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <DifficultyBadge level={caseStudy.difficulty} />
            <span className="text-sm text-gray-500">{domainLabels[caseStudy.domain]}</span>
          </div>
          
          <h1 className="text-4xl font-bold mb-4">{caseStudy.title}</h1>
          <p className="text-xl text-gray-600 mb-6">{caseStudy.description}</p>

          <div className="flex flex-wrap gap-2">
            {caseStudy.tags.map(tag => (
              <span key={tag} className="flex items-center text-sm bg-primary-100 text-primary-700 px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-2xl font-bold flex items-center">
                  <FileText className="w-6 h-6 mr-2 text-primary-600" />
                  问题背景
                </h2>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{caseStudy.background}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-2xl font-bold flex items-center">
                  <CheckCircle className="w-6 h-6 mr-2 text-primary-600" />
                  解决方案
                </h2>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-4">{caseStudy.solution}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-0">
                <div className="border-b border-gray-200">
                  <Tabs
                    tabs={[
                      { id: 'solution', label: '代码实现' },
                      { id: 'output', label: '运行结果' }
                    ]}
                    activeTab={activeTab}
                    onChange={setActiveTab}
                  />
                </div>

                {activeTab === 'solution' && (
                  <div>
                    <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-200">
                      <div className="flex items-center space-x-2">
                        <Code2 className="w-4 h-4 text-gray-600" />
                        <span className="text-sm text-gray-600">{caseStudy.title}.m</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleDownloadCode}
                        >
                          <Download className="w-4 h-4 mr-1" />
                          下载
                        </Button>
                        <Button
                          size="sm"
                          onClick={handleRunCode}
                          disabled={isExecuting}
                        >
                          <Play className="w-4 h-4 mr-1" />
                          {isExecuting ? '运行中...' : '运行'}
                        </Button>
                      </div>
                    </div>
                    <div className="h-[500px]">
                      <Editor
                        height="100%"
                        defaultLanguage="matlab"
                        theme="vs-light"
                        value={caseStudy.code}
                        options={{
                          readOnly: false,
                          minimap: { enabled: false },
                          fontSize: 14,
                          lineNumbers: 'on',
                          scrollBeyondLastLine: false,
                          automaticLayout: true,
                          tabSize: 4,
                          wordWrap: 'on'
                        }}
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'output' && (
                  <div className="p-4">
                    <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm whitespace-pre-wrap min-h-[400px]">
                      {output || caseStudy.results || '点击运行按钮查看结果...'}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">案例信息</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">难度</div>
                    <DifficultyBadge level={caseStudy.difficulty} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">领域</div>
                    <div className="font-medium">{domainLabels[caseStudy.domain]}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">标签</div>
                    <div className="flex flex-wrap gap-2">
                      {caseStudy.tags.map(tag => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="font-semibold mb-4">学习建议</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• 理解问题背景</li>
                    <li>• 分析解决方案</li>
                    <li>• 运行代码示例</li>
                    <li>• 尝试修改参数</li>
                    <li>• 应用到实际问题</li>
                  </ul>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <Button className="w-full" onClick={() => window.open('/editor', '_blank')}>
                    在编辑器中打开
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

export default CaseDetail;
