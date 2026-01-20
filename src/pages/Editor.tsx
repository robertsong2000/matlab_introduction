import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Save, Share, Download, Code2, Terminal } from 'lucide-react';
import { Card, CardContent, Button, Tabs } from '../components/common';
import { executeMatlabCode } from '../utils/matlabParser';

const CodeEditor = () => {
  const [code, setCode] = useState(`% MATLAB代码示例
% 计算斐波那契数列前10项

n = 10;
fib = zeros(1, n);
fib(1) = 1;
fib(2) = 1;

for i = 3:n
    fib(i) = fib(i-1) + fib(i-2);
end

disp('斐波那契数列前10项:');
disp(fib);

% 计算平均值
avg = mean(fib);
disp(['平均值: ', num2str(avg)]);
`);
  const [output, setOutput] = useState('');
  const [activeTab, setActiveTab] = useState('code');
  const [isExecuting, setIsExecuting] = useState(false);

  const handleRun = () => {
    setIsExecuting(true);
    const result = executeMatlabCode(code);
    
    setTimeout(() => {
      if (result.success) {
        setOutput(result.output || '代码执行成功');
      } else {
        setOutput(`错误:\n${result.error}`);
      }
      setIsExecuting(false);
      setActiveTab('output');
    }, 500);
  };

  const handleSave = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'script.m';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    const shareCode = btoa(code);
    const shareUrl = `${window.location.origin}/editor?code=${shareCode}`;
    navigator.clipboard.writeText(shareUrl);
    alert('分享链接已复制到剪贴板！');
  };

  const exampleCodes = [
    {
      name: '基础运算',
      code: `% 基础运算示例
a = 10;
b = 3;

sum = a + b;
diff = a - b;
prod = a * b;
quot = a / b;
power = a ^ b;

disp(['和: ', num2str(sum)]);
disp(['差: ', num2str(diff)]);
disp(['积: ', num2str(prod)]);
disp(['商: ', num2str(quot)]);
disp(['幂: ', num2str(power)]);
`
    },
    {
      name: '矩阵操作',
      code: `% 矩阵操作示例
A = [1, 2, 3; 4, 5, 6; 7, 8, 9];
B = [9, 8, 7; 6, 5, 4; 3, 2, 1];

disp('矩阵A:');
disp(A);
disp('矩阵B:');
disp(B);

% 矩阵加法
C = A + B;
disp('A + B:');
disp(C);

% 矩阵乘法
D = A * B;
disp('A * B:');
disp(D);

% 转置
E = A';
disp('A的转置:');
disp(E);
`
    },
    {
      name: '绘图示例',
      code: `% 绘图示例
x = linspace(0, 2*pi, 100);
y1 = sin(x);
y2 = cos(x);

figure;
plot(x, y1, 'b-', 'LineWidth', 2);
hold on;
plot(x, y2, 'r--', 'LineWidth', 2);
xlabel('x');
ylabel('y');
title('正弦和余弦函数');
legend('sin(x)', 'cos(x)');
grid on;

disp('图形已生成');
`
    },
    {
      name: '条件语句',
      code: `% 条件语句示例
score = 85;

if score >= 90
    grade = 'A';
    comment = '优秀';
elseif score >= 80
    grade = 'B';
    comment = '良好';
elseif score >= 70
    grade = 'C';
    comment = '中等';
elseif score >= 60
    grade = 'D';
    comment = '及格';
else
    grade = 'F';
    comment = '不及格';
end

disp(['分数: ', num2str(score)]);
disp(['等级: ', grade]);
disp(['评价: ', comment]);
`
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">MATLAB代码编辑器</h1>
          <p className="text-gray-600">在线编写、运行和调试MATLAB代码</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-0">
                <div className="border-b border-gray-200">
                  <Tabs
                    tabs={[
                      { id: 'code', label: '代码编辑' },
                      { id: 'output', label: '输出结果' }
                    ]}
                    activeTab={activeTab}
                    onChange={setActiveTab}
                  />
                </div>

                {activeTab === 'code' && (
                  <div>
                    <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-200">
                      <div className="flex items-center space-x-2">
                        <Code2 className="w-4 h-4 text-gray-600" />
                        <span className="text-sm text-gray-600">script.m</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleSave}
                        >
                          <Save className="w-4 h-4 mr-1" />
                          保存
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleShare}
                        >
                          <Share className="w-4 h-4 mr-1" />
                          分享
                        </Button>
                        <Button
                          size="sm"
                          onClick={handleRun}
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
                        value={code}
                        onChange={(value) => setCode(value || '')}
                        options={{
                          minimap: { enabled: false },
                          fontSize: 14,
                          lineNumbers: 'on',
                          scrollBeyondLastLine: false,
                          automaticLayout: true,
                          tabSize: 4,
                          wordWrap: 'on',
                          formatOnPaste: true,
                          formatOnType: true
                        }}
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'output' && (
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Terminal className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-medium text-gray-700">输出结果</span>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const blob = new Blob([output], { type: 'text/plain' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'output.txt';
                          a.click();
                          URL.revokeObjectURL(url);
                        }}
                      >
                        <Download className="w-4 h-4 mr-1" />
                        下载
                      </Button>
                    </div>
                    <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm whitespace-pre-wrap min-h-[400px]">
                      {output || '运行代码后，结果将显示在这里...'}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-4">示例代码</h3>
                <div className="space-y-2">
                  {exampleCodes.map((example, index) => (
                    <button
                      key={index}
                      onClick={() => setCode(example.code)}
                      className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-all text-sm"
                    >
                      <div className="font-medium">{example.name}</div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="font-semibold mb-4">快捷键</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>运行代码</span>
                      <kbd className="px-2 py-1 bg-gray-100 rounded">Ctrl+Enter</kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>保存</span>
                      <kbd className="px-2 py-1 bg-gray-100 rounded">Ctrl+S</kbd>
                    </div>
                    <div className="flex justify-between">
                      <span>格式化</span>
                      <kbd className="px-2 py-1 bg-gray-100 rounded">Shift+Alt+F</kbd>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="font-semibold mb-4">使用说明</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• 支持MATLAB基础语法</li>
                    <li>• 自动语法高亮</li>
                    <li>• 实时代码执行</li>
                    <li>• 支持代码保存与分享</li>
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

export default CodeEditor;
