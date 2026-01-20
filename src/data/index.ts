import { Course, Concept, CaseStudy, Exercise } from '../types';

export const courses: Course[] = [
  {
    id: 'course-1',
    title: 'MATLAB基础入门',
    description: '从零开始学习MATLAB的基本操作、变量定义、数据类型和基本运算',
    level: 'beginner',
    category: '基础入门',
    duration: 8,
    objectives: [
      '掌握MATLAB工作环境的使用',
      '理解变量和数据类型',
      '掌握基本运算和函数调用',
      '学会创建和运行脚本文件'
    ],
    keyPoints: [
      'MATLAB工作界面',
      '变量命名规则',
      '数值类型与运算',
      '脚本文件编写'
    ],
    difficulties: [
      'MATLAB语法与C/Python的区别',
      '矩阵运算的理解',
      '函数调用规则'
    ],
    lessons: [
      {
        id: 'lesson-1-1',
        title: 'MATLAB环境介绍',
        description: '了解MATLAB的工作界面、命令窗口、编辑器等基本组件',
        content: 'MATLAB提供了一个强大的集成开发环境，包括命令窗口、编辑器、工作区、当前文件夹等主要组件。命令窗口用于输入命令和查看输出结果，编辑器用于编写和保存脚本文件，工作区显示当前所有变量，当前文件夹管理文件访问路径。',
        duration: 1,
        codeExamples: [
          {
            id: 'ex-1-1-1',
            title: '第一个MATLAB命令',
            code: '% 在命令窗口输入\na = 5;\nb = 10;\nc = a + b;\ndisp(c)',
            explanation: '定义变量a和b，计算它们的和并显示结果',
            output: '15'
          }
        ]
      },
      {
        id: 'lesson-1-2',
        title: '变量与数据类型',
        description: '学习MATLAB中的变量定义和各种数据类型',
        content: 'MATLAB支持多种数据类型，包括数值类型（整数、浮点数、复数）、字符串、逻辑类型、结构体、细胞数组等。变量不需要声明类型，MATLAB会自动推断。变量名必须以字母开头，只能包含字母、数字和下划线。',
        duration: 2,
        codeExamples: [
          {
            id: 'ex-1-2-1',
            title: '基本数据类型',
            code: '% 数值类型\nx = 10;\ny = 3.14;\nz = 2+3i;\n\n% 字符串\nstr = "Hello MATLAB";\n\n% 逻辑类型\nflag = true;\n\ndisp([class(x), class(y), class(z), class(str), class(flag)])',
            explanation: '展示MATLAB中的基本数据类型',
            output: 'double    double    double    string    logical'
          },
          {
            id: 'ex-1-2-2',
            title: '矩阵创建',
            code: '% 创建矩阵\nA = [1, 2, 3; 4, 5, 6; 7, 8, 9];\n\n% 特殊矩阵\nzeros(2,3)  % 2x3零矩阵\nones(3,3)   % 3x3全1矩阵\neye(3)      % 3x3单位矩阵\nrand(2,2)   % 2x2随机矩阵\n\ndisp(A)',
            explanation: '演示矩阵的创建和特殊矩阵函数',
            output: '     1     2     3\n     4     5     6\n     7     8     9'
          }
        ]
      },
      {
        id: 'lesson-1-3',
        title: '基本运算',
        description: '学习MATLAB中的算术运算、关系运算和逻辑运算',
        content: 'MATLAB支持完整的数学运算符。算术运算符包括+、-、*、/、^等。关系运算符包括==、~=、<、>、<=、>=等。逻辑运算符包括&&、||、~等。注意MATLAB的运算符与C/Python有所不同。',
        duration: 2,
        codeExamples: [
          {
            id: 'ex-1-3-1',
            title: '算术运算',
            code: '% 基本运算\na = 10;\nb = 3;\n\nc1 = a + b;   % 加法\nc2 = a - b;   % 减法\nc3 = a * b;   % 乘法\nc4 = a / b;   % 除法\nc5 = a ^ b;   % 幂运算\n\ndisp([c1, c2, c3, c4, c5])',
            explanation: '演示基本的算术运算',
            output: '    13     7    30    3.3333  1000'
          },
          {
            id: 'ex-1-3-2',
            title: '矩阵运算',
            code: '% 矩阵运算\nA = [1, 2; 3, 4];\nB = [5, 6; 7, 8];\n\n% 矩阵加法\nC = A + B;\n\n% 矩阵乘法\nD = A * B;\n\n% 元素乘法\nE = A .* B;\n\ndisp("A + B:");\ndisp(C);\ndisp("A * B:");\ndisp(D);',
            explanation: '演示矩阵的加法、乘法和元素乘法',
            output: 'A + B:\n     6     8\n    10    12\nA * B:\n    19    22\n    43    50'
          }
        ]
      },
      {
        id: 'lesson-1-4',
        title: '脚本文件',
        description: '学习如何创建、保存和运行MATLAB脚本文件',
        content: '脚本文件是包含一系列MATLAB命令的文本文件，扩展名为.m。脚本文件可以重复执行，便于代码组织和调试。在编辑器中编写脚本，保存后可以运行或调用。脚本中的变量会保存到工作区中。',
        duration: 2,
        codeExamples: [
          {
            id: 'ex-1-4-1',
            title: '创建脚本',
            code: '% 这是一个简单的脚本文件\n% 计算圆的面积和周长\n\nradius = 5;\narea = pi * radius^2;\ncircumference = 2 * pi * radius;\n\ndisp(["半径: ", num2str(radius)]);\ndisp(["面积: ", num2str(area)]);\ndisp(["周长: ", num2str(circumference)]);',
            explanation: '创建一个计算圆面积和周长的脚本',
            output: '半径: 5\n面积: 78.5398\n周长: 31.4159'
          }
        ]
      }
    ]
  },
  {
    id: 'course-2',
    title: 'MATLAB语法进阶',
    description: '深入学习MATLAB的流程控制、函数定义、数组操作等高级语法',
    level: 'intermediate',
    category: '语法进阶',
    duration: 12,
    objectives: [
      '掌握条件语句和循环结构',
      '学会自定义函数',
      '理解数组与矩阵操作',
      '掌握字符串处理'
    ],
    keyPoints: [
      'if-else条件判断',
      'for和while循环',
      '函数定义与调用',
      '数组索引与切片'
    ],
    difficulties: [
      '向量化编程思维',
      '函数参数传递',
      '多维数组操作'
    ],
    lessons: [
      {
        id: 'lesson-2-1',
        title: '条件语句',
        description: '学习if-else、switch-case等条件控制语句',
        content: '条件语句用于根据不同条件执行不同的代码块。if-elseif-else结构可以处理多个条件，switch-case结构用于多分支选择。注意MATLAB的if语句必须以end结束。',
        duration: 2,
        codeExamples: [
          {
            id: 'ex-2-1-1',
            title: 'if-else语句',
            code: 'score = 85;\n\nif score >= 90\n    grade = "A";\nelseif score >= 80\n    grade = "B";\nelseif score >= 70\n    grade = "C";\nelse\n    grade = "D";\nend\n\ndisp(["成绩等级: ", grade])',
            explanation: '根据分数判断成绩等级',
            output: '成绩等级: B'
          },
          {
            id: 'ex-2-1-2',
            title: 'switch-case语句',
            code: 'day = 3;\n\nswitch day\n    case 1\n        dayName = "Monday";\n    case 2\n        dayName = "Tuesday";\n    case 3\n        dayName = "Wednesday";\n    case 4\n        dayName = "Thursday";\n    case 5\n        dayName = "Friday";\n    otherwise\n        dayName = "Weekend";\nend\n\ndisp(dayName)',
            explanation: '使用switch-case判断星期几',
            output: 'Wednesday'
          }
        ]
      },
      {
        id: 'lesson-2-2',
        title: '循环结构',
        description: '学习for循环和while循环的使用',
        content: '循环用于重复执行代码块。for循环用于已知次数的循环，while循环用于满足条件时重复。MATLAB支持向量化操作，通常比循环更高效。',
        duration: 3,
        codeExamples: [
          {
            id: 'ex-2-2-1',
            title: 'for循环',
            code: '% 计算阶乘\nn = 5;\nfactorial = 1;\n\nfor i = 1:n\n    factorial = factorial * i;\nend\n\ndisp([num2str(n), "! = ", num2str(factorial)])',
            explanation: '使用for循环计算阶乘',
            output: '5! = 120'
          },
          {
            id: 'ex-2-2-2',
            title: 'while循环',
            code: '% 计算斐波那契数列\nn = 10;\nfib = zeros(1, n);\nfib(1) = 1;\nfib(2) = 1;\n\ni = 3;\nwhile i <= n\n    fib(i) = fib(i-1) + fib(i-2);\n    i = i + 1;\nend\n\ndisp(fib)',
            explanation: '使用while循环生成斐波那契数列',
            output: '     1     1     2     3     5     8    13    21    34    55'
          }
        ]
      },
      {
        id: 'lesson-2-3',
        title: '函数定义',
        description: '学习如何定义和调用自定义函数',
        content: '函数是可重用的代码块，接受输入参数并返回输出。函数文件名必须与函数名相同。函数有自己的工作空间，不会影响主工作区。',
        duration: 3,
        codeExamples: [
          {
            id: 'ex-2-3-1',
            title: '定义函数',
            code: 'function result = square(x)\n    result = x^2;\nend\n\n% 调用函数\nvalue = 5;\nsquaredValue = square(value);\ndisp([num2str(value), "的平方是", num2str(squaredValue)])',
            explanation: '定义一个平方函数并调用',
            output: '5的平方是25'
          },
          {
            id: 'ex-2-3-2',
            title: '多参数函数',
            code: 'function [sum, product] = calculate(a, b)\n    sum = a + b;\n    product = a * b;\nend\n\n% 调用函数\n[s, p] = calculate(5, 3);\ndisp(["和: ", num2str(s)]);\ndisp(["积: ", num2str(p)]);',
            explanation: '定义返回多个值的函数',
            output: '和: 8\n积: 15'
          }
        ]
      },
      {
        id: 'lesson-2-4',
        title: '数组操作',
        description: '学习数组的索引、切片和操作',
        content: 'MATLAB中数组索引从1开始。可以使用冒号运算符进行切片，使用逻辑索引进行条件选择。掌握数组操作是高效MATLAB编程的关键。',
        duration: 3,
        codeExamples: [
          {
            id: 'ex-2-4-1',
            title: '数组索引',
            code: '% 创建数组\narr = [10, 20, 30, 40, 50];\n\n% 索引访问\nelement = arr(3);\n\n% 切片\nsubset = arr(2:4);\n\n% 逻辑索引\nfiltered = arr(arr > 25);\n\ndisp("第三个元素:");\ndisp(element);\ndisp("2-4元素:");\ndisp(subset);\ndisp("大于25的元素:");\ndisp(filtered);',
            explanation: '演示数组的索引、切片和逻辑索引',
            output: '第三个元素:\n    30\n2-4元素:\n    20    30    40\n大于25的元素:\n    30    40    50'
          }
        ]
      }
    ]
  },
  {
    id: 'course-3',
    title: '数据处理与分析',
    description: '学习MATLAB的数据导入导出、统计分析、数据可视化等数据处理技能',
    level: 'intermediate',
    category: '数据处理',
    duration: 10,
    objectives: [
      '掌握数据导入导出方法',
      '学会基本统计分析',
      '掌握数据可视化技巧',
      '理解数据清洗方法'
    ],
    keyPoints: [
      'CSV/Excel文件读写',
      '统计函数应用',
      '绘图函数使用',
      '数据预处理'
    ],
    difficulties: [
      '大数据处理效率',
      '复杂图表定制',
      '数据缺失值处理'
    ],
    lessons: [
      {
        id: 'lesson-3-1',
        title: '数据导入导出',
        description: '学习从各种格式文件中导入数据和导出结果',
        content: 'MATLAB支持多种数据格式，包括CSV、Excel、TXT、MAT文件等。导入函数包括readtable、csvread、xlsread等，导出函数包括writetable、csvwrite、xlswrite等。',
        duration: 2,
        codeExamples: [
          {
            id: 'ex-3-1-1',
            title: 'CSV文件读写',
            code: '% 写入CSV文件\ndata = [1, 2, 3; 4, 5, 6; 7, 8, 9];\ncsvwrite("data.csv", data);\n\n% 读取CSV文件\nloadedData = csvread("data.csv");\ndisp(loadedData)',
            explanation: '演示CSV文件的写入和读取',
            output: '     1     2     3\n     4     5     6\n     7     8     9'
          },
          {
            id: 'ex-3-1-2',
            title: '表格操作',
            code: '% 创建表格\ndata = table();\ndata.Name = ["Alice"; "Bob"; "Charlie"];\ndata.Age = [25; 30; 35];\ndata.Score = [85; 92; 78];\n\n% 显示表格\ndisp(data);\n\n% 访问列\nages = data.Age;\navgAge = mean(ages);\ndisp(["平均年龄: ", num2str(avgAge)]);',
            explanation: '演示table数据结构的创建和操作',
            output: '平均年龄: 30'
          }
        ]
      },
      {
        id: 'lesson-3-2',
        title: '统计分析',
        description: '学习MATLAB中的基本统计函数',
        content: 'MATLAB提供了丰富的统计函数，包括mean（均值）、median（中位数）、std（标准差）、var（方差）、corr（相关系数）等。这些函数可以快速分析数据特征。',
        duration: 3,
        codeExamples: [
          {
            id: 'ex-3-2-1',
            title: '基本统计量',
            code: '% 生成数据\ndata = [12, 15, 18, 22, 25, 28, 30, 33, 35, 40];\n\n% 计算统计量\nmeanVal = mean(data);\nmedianVal = median(data);\nstdVal = std(data);\nvarVal = var(data);\nminVal = min(data);\nmaxVal = max(data);\n\ndisp(["均值: ", num2str(meanVal)]);\ndisp(["中位数: ", num2str(medianVal)]);\ndisp(["标准差: ", num2str(stdVal)]);\ndisp(["最小值: ", num2str(minVal)]);\ndisp(["最大值: ", num2str(maxVal)]);',
            explanation: '计算数据的基本统计量',
            output: '均值: 25.8\n中位数: 26.5\n标准差: 9.0945\n最小值: 12\n最大值: 40'
          }
        ]
      },
      {
        id: 'lesson-3-3',
        title: '数据可视化',
        description: '学习MATLAB的绘图函数和图表定制',
        content: 'MATLAB提供了强大的绘图功能。plot用于绘制折线图，scatter用于散点图，bar用于柱状图，histogram用于直方图。可以添加标题、标签、图例等元素美化图表。',
        duration: 3,
        codeExamples: [
          {
            id: 'ex-3-3-1',
            title: '基础绘图',
            code: '% 生成数据\nx = linspace(0, 2*pi, 100);\ny1 = sin(x);\ny2 = cos(x);\n\n% 绘制图形\nfigure;\nplot(x, y1, "b-", "LineWidth", 2);\nhold on;\nplot(x, y2, "r--", "LineWidth", 2);\nhold off;\n\n% 添加标签和标题\nxlabel("x");\nylabel("y");\ntitle("正弦和余弦函数");\nlegend("sin(x)", "cos(x)");\ngrid on;\n\ndisp("图形已生成");',
            explanation: '绘制正弦和余弦函数的对比图',
            output: '显示正弦和余弦波形图'
          },
          {
            id: 'ex-3-3-2',
            title: '子图绘制',
            code: '% 生成数据\nx = linspace(0, 10, 100);\ny1 = sin(x);\ny2 = cos(x);\ny3 = exp(-0.5*x);\n\n% 创建子图\nfigure;\nsubplot(2,2,1);\nplot(x, y1);\ntitle("正弦函数");\n\nsubplot(2,2,2);\nplot(x, y2);\ntitle("余弦函数");\n\nsubplot(2,2,3);\nplot(x, y3);\ntitle("指数衰减");\n\nsubplot(2,2,4);\nplot(x, y1.*y2);\ntitle("乘积函数");\n\ndisp("子图已生成");',
            explanation: '在一个图形窗口中绘制多个子图',
            output: '显示2x2子图布局'
          }
        ]
      }
    ]
  },
  {
    id: 'course-4',
    title: '高级编程技巧',
    description: '掌握面向对象编程、错误处理、性能优化等高级编程技术',
    level: 'advanced',
    category: '高级编程',
    duration: 15,
    objectives: [
      '理解面向对象编程',
      '掌握错误处理机制',
      '学会性能优化技巧',
      '掌握并行计算基础'
    ],
    keyPoints: [
      '类与对象',
      '异常处理',
      '代码优化',
      '并行计算'
    ],
    difficulties: [
      '面向对象设计模式',
      '内存管理',
      '并行算法设计'
    ],
    lessons: [
      {
        id: 'lesson-4-1',
        title: '面向对象编程',
        description: '学习MATLAB中的类定义和对象使用',
        content: 'MATLAB支持完整的面向对象编程特性。使用classdef定义类，包含properties（属性）和methods（方法）。支持继承、封装、多态等OOP特性。',
        duration: 4,
        codeExamples: [
          {
            id: 'ex-4-1-1',
            title: '定义一个简单的类',
            code: 'classdef Rectangle\n    properties\n        width\n        height\n    end\n    \n    methods\n        function obj = Rectangle(w, h)\n            obj.width = w;\n            obj.height = h;\n        end\n        \n        function area = getArea(obj)\n            area = obj.width * obj.height;\n        end\n        \n        function perimeter = getPerimeter(obj)\n            perimeter = 2 * (obj.width + obj.height);\n        end\n    end\nend\n\n% 使用类\nrect = Rectangle(5, 3);\ndisp(["面积: ", num2str(rect.getArea())]);\ndisp(["周长: ", num2str(rect.getPerimeter())]);',
            explanation: '定义一个矩形类并计算面积和周长',
            output: '面积: 15\n周长: 16'
          }
        ]
      },
      {
        id: 'lesson-4-2',
        title: '错误处理',
        description: '学习try-catch语句进行异常处理',
        content: '使用try-catch结构可以捕获和处理运行时错误。try块中放置可能出错的代码，catch块中处理异常。可以使用MException对象获取错误信息。',
        duration: 3,
        codeExamples: [
          {
            id: 'ex-4-2-1',
            title: 'try-catch示例',
            code: 'try\n    % 尝试打开文件\n    fid = fopen("nonexistent.txt", "r");\n    if fid == -1\n        error("无法打开文件");\n    end\n    fclose(fid);\ncatch ME\n    % 处理错误\n    disp(["错误: ", ME.message]);\n    disp("请检查文件路径和名称");\nend',
            explanation: '使用try-catch处理文件打开错误',
            output: '错误: 无法打开文件\n请检查文件路径和名称'
          }
        ]
      },
      {
        id: 'lesson-4-3',
        title: '性能优化',
        description: '学习MATLAB代码性能优化技巧',
        content: 'MATLAB性能优化的关键包括：避免循环、使用向量化操作、预分配数组、使用内置函数、减少数据类型转换等。profiler工具可以帮助分析代码性能瓶颈。',
        duration: 4,
        codeExamples: [
          {
            id: 'ex-4-3-1',
            title: '向量化优化',
            code: '% 低效的循环方式\nn = 1000000;\nx = 1:n;\n\n% 方法1: 使用循环（慢）\ntic;\ny1 = zeros(1, n);\nfor i = 1:n\n    y1(i) = x(i)^2;\nend\ntime1 = toc;\n\n% 方法2: 向量化（快）\ntic;\ny2 = x.^2;\ntime2 = toc;\n\ndisp(["循环时间: ", num2str(time1), "秒"]);\ndisp(["向量化时间: ", num2str(time2), "秒"]);\ndisp(["加速比: ", num2str(time1/time2)]);',
            explanation: '对比循环和向量化的性能差异',
            output: '显示向量化比循环快很多'
          }
        ]
      }
    ]
  },
  {
    id: 'course-5',
    title: '专业应用开发',
    description: '学习在信号处理、图像处理、控制系统、机器学习等领域的MATLAB应用',
    level: 'expert',
    category: '专业应用',
    duration: 20,
    objectives: [
      '掌握信号处理工具箱',
      '学会图像处理技术',
      '理解控制系统设计',
      '掌握机器学习基础'
    ],
    keyPoints: [
      '信号分析与滤波',
      '图像增强与分割',
      'PID控制器设计',
      '分类与回归算法'
    ],
    difficulties: [
      '复杂算法实现',
      '参数调优',
      '结果分析与解释'
    ],
    lessons: [
      {
        id: 'lesson-5-1',
        title: '信号处理基础',
        description: '学习信号生成、分析和滤波的基本方法',
        content: 'MATLAB的信号处理工具箱提供了强大的信号处理功能。可以生成各种信号（正弦、方波、噪声等），进行频域分析（FFT），设计滤波器（低通、高通、带通等）。',
        duration: 4,
        codeExamples: [
          {
            id: 'ex-5-1-1',
            title: '生成并分析正弦信号',
            code: '% 生成正弦信号\nfs = 1000;  % 采样频率\nt = 0:1/fs:1;  % 时间向量\nf = 50;  % 频率\nsignal = sin(2*pi*f*t);\n\n% 添加噪声\nnoise = 0.5*randn(size(t));\nnoisySignal = signal + noise;\n\n% FFT分析\nN = length(signal);\nfrequencies = (0:N-1)*(fs/N);\nfftSignal = fft(noisySignal);\nfftMag = abs(fftSignal);\n\n% 绘制信号\nfigure;\nsubplot(2,1,1);\nplot(t, noisySignal);\nxlabel("时间 (s)");\nylabel("幅值");\ntitle("含噪正弦信号");\ngrid on;\n\nsubplot(2,1,2);\nplot(frequencies(1:N/2), fftMag(1:N/2));\nxlabel("频率 (Hz)");\nylabel("幅值");\ntitle("频谱分析");\ngrid on;\n\ndisp("信号分析完成");',
            explanation: '生成含噪正弦信号并进行频谱分析',
            output: '显示时域信号和频域频谱图'
          }
        ]
      },
      {
        id: 'lesson-5-2',
        title: '图像处理入门',
        description: '学习MATLAB图像读取、显示和基本处理',
        content: 'MATLAB的图像处理工具箱提供了丰富的图像处理功能。可以读取各种格式图像，进行灰度转换、滤波、边缘检测、分割等操作。图像在MATLAB中通常表示为矩阵。',
        duration: 4,
        codeExamples: [
          {
            id: 'ex-5-2-1',
            title: '图像基本操作',
            code: '% 读取图像\nimg = imread("peppers.png");\n\n% 转换为灰度图\nimgGray = rgb2gray(img);\n\n% 图像增强\nimgEnhanced = histeq(imgGray);\n\n% 边缘检测\nedgeImg = edge(imgGray, "Sobel");\n\n% 显示结果\nfigure;\nsubplot(2,2,1); imshow(img); title("原图");\nsubplot(2,2,2); imshow(imgGray); title("灰度图");\nsubplot(2,2,3); imshow(imgEnhanced); title("直方图均衡");\nsubplot(2,2,4); imshow(edgeImg); title("边缘检测");\n\ndisp("图像处理完成");',
            explanation: '演示图像的灰度转换、增强和边缘检测',
            output: '显示原图、灰度图、增强图和边缘检测结果'
          }
        ]
      },
      {
        id: 'lesson-5-3',
        title: '控制系统设计',
        description: '学习使用MATLAB设计控制系统',
        content: 'MATLAB的控制系统工具箱提供了控制系统分析和设计的完整功能。可以创建传递函数、状态空间模型，进行时域和频域分析，设计PID控制器，仿真系统响应。',
        duration: 4,
        codeExamples: [
          {
            id: 'ex-5-3-1',
            title: 'PID控制器设计',
            code: '% 系统传递函数\nnum = [1];\nden = [1 2 1];\nsys = tf(num, den);\n\n% PID控制器参数\nKp = 2;\nKi = 1;\nKd = 0.5;\n\n% PID控制器\nC = pid(Kp, Ki, Kd);\n\n% 闭环系统\nT = feedback(C*sys, 1);\n\n% 阶跃响应\nfigure;\nstep(T);\ntitle("PID控制系统阶跃响应");\ngrid on;\n\n% 性能指标\ninfo = stepinfo(T);\ndisp(["上升时间: ", num2str(info.RiseTime), "s"]);\ndisp(["超调量: ", num2str(info.Overshoot), "%"]);\ndisp(["调节时间: ", num2str(info.SettlingTime), "s"]);',
            explanation: '设计PID控制器并仿真系统响应',
            output: '显示阶跃响应曲线并输出性能指标'
          }
        ]
      },
      {
        id: 'lesson-5-4',
        title: '机器学习基础',
        description: '学习MATLAB中的基本机器学习算法',
        content: 'MATLAB提供了统计与机器学习工具箱，包含分类、回归、聚类等算法。可以使用fitcsvm训练支持向量机，fitrlinear训练线性回归，kmeans进行聚类等。',
        duration: 4,
        codeExamples: [
          {
            id: 'ex-5-4-1',
            title: '线性回归',
            code: '% 生成数据\nx = linspace(0, 10, 100)";\ny_true = 2*x + 3 + randn(100, 1);\n\n% 线性回归\nX = [ones(100, 1), x];\nbeta = X \\ y_true;\ny_pred = X * beta;\n\n% 计算R平方\nSST = sum((y_true - mean(y_true)).^2);\nSSE = sum((y_true - y_pred).^2);\nR2 = 1 - SSE/SST;\n\n% 绘制结果\nfigure;\nscatter(x, y_true, "filled", "MarkerFaceAlpha", 0.5);\nhold on;\nplot(x, y_pred, "r-", "LineWidth", 2);\nplot(x, 2*x + 3, "b--", "LineWidth", 2);\nlegend("数据点", "回归线", "真实线");\nxlabel("x");\nylabel("y");\ntitle(["线性回归 (R² = ", num2str(R2, "%.4f"), ")"]);\ngrid on;\n\ndisp(["斜率: ", num2str(beta(2))]);\ndisp(["截距: ", num2str(beta(1))]);\ndisp(["R平方: ", num2str(R2)]);',
            explanation: '使用最小二乘法进行线性回归分析',
            output: '显示数据点、回归线和真实线，并输出回归参数'
          }
        ]
      }
    ]
  }
];

export const concepts: Concept[] = [
  {
    id: 'concept-1',
    title: '矩阵与向量',
    description: '理解MATLAB中矩阵和向量的基本概念与操作',
    category: '基础概念',
    difficulty: 'basic',
    content: '矩阵是MATLAB的核心数据结构，所有数据都以矩阵形式存储。向量是矩阵的特殊形式，只有一行或一列。MATLAB的矩阵运算基于线性代数理论，与标量运算有很大不同。理解矩阵运算对于高效MATLAB编程至关重要。',
    examples: [
      {
        id: 'ex-concept-1-1',
        title: '矩阵创建与运算',
        code: '% 创建矩阵\nA = [1, 2, 3; 4, 5, 6; 7, 8, 9];\n\n% 矩阵运算\nB = A * 2;  % 标量乘法\nC = A + A;  % 矩阵加法\nD = A * A;  % 矩阵乘法\nE = A.^2;  % 元素平方\n\n% 矩阵转置\nF = A\';\n\n% 矩阵求逆\nG = inv(A);\n\ndisp("矩阵A:");\ndisp(A);\ndisp("A的转置:");\ndisp(F);\ndisp("A的逆矩阵:");\ndisp(G);',
        explanation: '演示矩阵的创建和基本运算，包括标量乘法、矩阵加法、矩阵乘法、元素运算、转置和求逆'
      },
      {
        id: 'ex-concept-1-2',
        title: '向量操作',
        code: '% 创建向量\nv1 = [1, 2, 3, 4, 5];  % 行向量\nv2 = [1; 2; 3; 4; 5];  % 列向量\n\n% 向量运算\ndotProduct = v1 * v2;  % 点积\ncrossProduct = cross(v1(1:3), v2(1:3));  % 叉积\nnormV1 = norm(v1);  % 范数\n\n% 向量拼接\nv3 = [v1, 6, 7, 8];  % 水平拼接\nv4 = [v1; 6, 7, 8];  % 垂直拼接\n\ndisp(["点积: ", num2str(dotProduct)]);\ndisp(["范数: ", num2str(normV1)]);\ndisp("拼接后的向量:");\ndisp(v3);',
        explanation: '演示向量的创建、点积、叉积、范数和拼接操作'
      }
    ],
    relatedConcepts: ['concept-2', 'concept-3']
  },
  {
    id: 'concept-2',
    title: '函数与脚本',
    description: '学习MATLAB中函数和脚本文件的使用',
    category: '编程基础',
    difficulty: 'basic',
    content: '函数是可重用的代码块，接受输入参数并返回输出。脚本是一系列命令的集合，保存在.m文件中。函数有自己的工作空间，而脚本共享主工作空间。合理使用函数可以提高代码的可读性和可维护性。',
    examples: [
      {
        id: 'ex-concept-2-1',
        title: '定义并调用函数',
        code: 'function result = square(x)\n    % 计算平方\n    result = x^2;\nend\n\nfunction [sum, diff] = calculate(a, b)\n    % 计算和与差\n    sum = a + b;\n    diff = a - b;\nend\n\n% 调用函数\nval = 5;\nsquared = square(val);\ndisp([num2str(val), "的平方是", num2str(squared)]);\n\n[s, d] = calculate(10, 3);\ndisp(["和: ", num2str(s), ", 差: ", num2str(d)]);',
        explanation: '定义单输出和多输出函数，并演示函数调用'
      },
      {
        id: 'ex-concept-2-2',
        title: '匿名函数',
        code: '% 定义匿名函数\nsquare = @(x) x^2;\ncube = @(x) x^3;\n\n% 使用匿名函数\nx = 5;\ndisp(["平方: ", num2str(square(x))]);\ndisp(["立方: ", num2str(cube(x))]);\n\n% 匿名函数作为参数\nf = @(x) sin(x) + cos(x);\nx_vals = 0:0.1:2*pi;\ny_vals = arrayfun(f, x_vals);\n\n% 绘制\nfigure;\nplot(x_vals, y_vals);\ntitle("sin(x) + cos(x)");\nxlabel("x");\nylabel("y");\ngrid on;',
        explanation: '演示匿名函数的定义和使用，以及作为函数参数传递'
      }
    ],
    relatedConcepts: ['concept-1', 'concept-4']
  },
  {
    id: 'concept-3',
    title: '索引与切片',
    description: '掌握MATLAB中数组索引和切片的高级技巧',
    category: '数据操作',
    difficulty: 'intermediate',
    content: 'MATLAB的索引从1开始，支持多种索引方式：线性索引、下标索引、逻辑索引、冒号索引等。熟练掌握索引技巧可以大幅提高代码效率。',
    examples: [
      {
        id: 'ex-concept-3-1',
        title: '基本索引',
        code: '% 创建矩阵\nA = [1, 2, 3, 4; 5, 6, 7, 8; 9, 10, 11, 12];\n\n% 下标索引\nelement = A(2,3);  % 第2行第3列\nrow = A(1,:);  % 第1行\ncol = A(:,2);  % 第2列\n\n% 切片\nsubmatrix = A(1:2, 2:3);  % 子矩阵\n\n% 冒号索引\nallRows = A(:, :);  % 所有行和列\n\n% 线性索引\nlinear = A(5);  % 第5个元素\n\ndisp("元素A(2,3):");\ndisp(element);\ndisp("第1行:");\ndisp(row);\ndisp("第2列:");\ndisp(col);\ndisp("子矩阵:");\ndisp(submatrix);',
        explanation: '演示下标索引、切片、冒号索引和线性索引'
      },
      {
        id: 'ex-concept-3-2',
        title: '逻辑索引',
        code: '% 创建数组\narr = [10, 25, 15, 30, 20, 35, 18, 28];\n\n% 逻辑索引\nlarge = arr(arr > 20);  % 大于20的元素\nsmall = arr(arr < 20);  % 小于20的元素\n\n% 组合条件\nbetween = arr(arr > 15 & arr < 30);  % 15到30之间的元素\n\n% 修改满足条件的元素\narr(arr > 25) = 25;  % 将大于25的元素设为25\n\ndisp("大于20的元素:");\ndisp(large);\ndisp("15到30之间的元素:");\ndisp(between);\ndisp("修改后的数组:");\ndisp(arr);',
        explanation: '使用逻辑索引筛选和修改数组元素'
      }
    ],
    relatedConcepts: ['concept-1', 'concept-2']
  },
  {
    id: 'concept-4',
    title: '字符串处理',
    description: '学习MATLAB中字符串的创建和操作',
    category: '数据处理',
    difficulty: 'intermediate',
    content: 'MATLAB支持字符串数组和字符数组两种字符串类型。字符串数组使用双引号，字符数组使用单引号。提供了丰富的字符串操作函数，包括连接、分割、查找、替换等。',
    examples: [
      {
        id: 'ex-concept-4-1',
        title: '字符串基本操作',
        code: '% 创建字符串\nstr1 = "Hello";\nstr2 = "MATLAB";\n\n% 字符串连接\ncombined = str1 + " " + str2;\n\n% 字符串长度\nlen1 = length(str1);\nlen2 = strlength(str2);\n\n% 提取子串\nsubstring = extractBetween(combined, " ", " ");\n\n% 字符串替换\nreplaced = replace(combined, "MATLAB", "World");\n\n% 字符串分割\nparts = split(combined, " ");\n\ndisp("连接:");\ndisp(combined);\ndisp("分割:");\ndisp(parts);\ndisp("替换:");\ndisp(replaced);',
        explanation: '演示字符串的连接、长度计算、提取、替换和分割'
      },
      {
        id: 'ex-concept-4-2',
        title: '字符串搜索与比较',
        code: '% 创建字符串\ntext = "MATLAB is a powerful programming language";\n\n% 查找子串\nidx1 = contains(text, "powerful");\nidx2 = contains(text, "Python");\n\n% 查找位置\npos = strfind(text, "programming");\n\n% 字符串比较\nstr1 = "Hello";\nstr2 = "hello";\nequal = strcmp(str1, str2);\nequalIgnoreCase = strcmpi(str1, str2);\n\ndisp(["包含powerful: ", num2str(idx1)]);\ndisp(["包含Python: ", num2str(idx2)]);\ndisp(["programming位置: ", num2str(pos)]);\ndisp(["区分大小写比较: ", num2str(equal)]);\ndisp(["忽略大小写比较: ", num2str(equalIgnoreCase)]);',
        explanation: '演示字符串的搜索、位置查找和比较'
      }
    ],
    relatedConcepts: ['concept-2', 'concept-3']
  }
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'case-1',
    title: '股票价格分析',
    domain: 'data-analysis',
    difficulty: 'intermediate',
    description: '使用MATLAB分析股票价格数据，计算收益率和波动率',
    background: '股票价格分析是金融领域的重要应用。通过历史价格数据，可以计算收益率、波动率、移动平均等技术指标，为投资决策提供参考。本案例使用模拟数据演示完整的分析流程。',
    solution: '首先生成模拟的股票价格数据，然后计算日收益率。使用统计函数计算平均收益率和波动率（标准差）。绘制价格走势图和收益率分布图，直观展示数据特征。',
    code: `% 生成模拟股票数据
days = 100;
initialPrice = 100;
returns = randn(days, 1) * 0.02;  % 2%的日波动
prices = [initialPrice; initialPrice * cumprod(1 + returns)];

% 计算收益率
dailyReturns = diff(prices) ./ prices(1:end-1) * 100;

% 计算统计指标
meanReturn = mean(dailyReturns);
stdReturn = std(dailyReturns);
maxReturn = max(dailyReturns);
minReturn = min(dailyReturns);

% 计算移动平均
window = 10;
movingAvg = movmean(prices, window);

% 绘制价格和收益率
figure;
subplot(2,2,1);
plot(prices, 'b-', 'LineWidth', 1.5);
hold on;
plot(movingAvg, 'r--', 'LineWidth', 1.5);
hold off;
title('股票价格走势');
xlabel('天数');
ylabel('价格');
legend('价格', '10日均线');
grid on;

subplot(2,2,2);
plot(dailyReturns, 'b-', 'LineWidth', 1);
title('日收益率');
xlabel('天数');
ylabel('收益率 (%)');
grid on;

subplot(2,2,3);
histogram(dailyReturns, 20, 'FaceColor', [0.2, 0.6, 0.8]);
title('收益率分布');
xlabel('收益率 (%)');
ylabel('频数');
grid on;

subplot(2,2,4);
boxplot(dailyReturns);
title('收益率箱线图');
ylabel('收益率 (%)');
grid on;

% 输出统计结果
disp('=== 股票价格分析结果 ===');
disp(['平均日收益率: ', num2str(meanReturn, '%.4f'), '%']);
disp(['收益率标准差: ', num2str(stdReturn, '%.4f'), '%']);
disp(['最大日收益率: ', num2str(maxReturn, '%.4f'), '%']);
disp(['最小日收益率: ', num2str(minReturn, '%.4f'), '%']);
disp(['当前价格: ', num2str(prices(end), '%.2f')]);
disp(['最高价格: ', num2str(max(prices), '%.2f')]);
disp(['最低价格: ', num2str(min(prices), '%.2f')]);`,
    results: '显示股票价格走势图、收益率图、分布图和箱线图，并输出详细的统计指标',
    tags: ['数据分析', '金融', '统计分析', '时间序列']
  },
  {
    id: 'case-2',
    title: '图像边缘检测',
    domain: 'image-processing',
    difficulty: 'intermediate',
    description: '使用MATLAB实现图像边缘检测算法',
    background: '边缘检测是图像处理的基础技术，用于识别图像中物体的边界。常用的边缘检测算子包括Sobel、Prewitt、Canny等。本案例使用Sobel算子实现边缘检测，并比较不同方向的边缘。',
    solution: '读取彩色图像并转换为灰度图。定义Sobel算子的水平和垂直卷积核。使用imfilter函数进行卷积运算，得到水平和垂直方向的边缘。计算边缘强度作为两个方向的平方和的平方根。显示原图和边缘检测结果。',
    code: `% 读取图像
img = imread('peppers.png');
imgGray = rgb2gray(img);

% Sobel算子
Gx = [-1 0 1; -2 0 2; -1 0 1];
Gy = [-1 -2 -1; 0 0 0; 1 2 1];

% 卷积运算
edgeX = imfilter(double(imgGray), Gx);
edgeY = imfilter(double(imgGray), Gy);
edgeMag = sqrt(edgeX.^2 + edgeY.^2);
edgeDir = atan2(edgeY, edgeX);

% 阈值处理
threshold = 50;
edgeBinary = edgeMag > threshold;

% 显示结果
figure;
subplot(2,3,1); imshow(img); title('原图');
subplot(2,3,2); imshow(imgGray); title('灰度图');
subplot(2,3,3); imshow(uint8(abs(edgeX))); title('X方向边缘');
subplot(2,3,4); imshow(uint8(abs(edgeY))); title('Y方向边缘');
subplot(2,3,5); imshow(uint8(edgeMag)); title('边缘强度');
subplot(2,3,6); imshow(edgeBinary); title('二值化边缘');

% 输出统计信息
disp('=== 图像边缘检测结果 ===');
disp(['图像尺寸: ', num2str(size(imgGray))]);
disp(['最大边缘强度: ', num2str(max(edgeMag(:)), '%.2f')]);
disp(['平均边缘强度: ', num2str(mean(edgeMag(:)), '%.2f')]);
disp(['边缘像素数量: ', num2str(sum(edgeBinary(:)))]);
disp(['边缘像素比例: ', num2str(sum(edgeBinary(:))/numel(edgeBinary)*100, '%.2f'), '%']);`,
    results: '显示原图、灰度图、X方向边缘、Y方向边缘、边缘强度和二值化边缘，并输出边缘统计信息',
    tags: ['图像处理', '边缘检测', 'Sobel算子', '卷积']
  },
  {
    id: 'case-3',
    title: 'PID控制器设计',
    domain: 'control-system',
    difficulty: 'advanced',
    description: '使用MATLAB设计和仿真PID控制器',
    background: 'PID控制器是工业控制中最常用的控制器，由比例(P)、积分(I)、微分(D)三个部分组成。通过调整三个参数，可以实现对系统的精确控制。本案例设计一个二阶系统的PID控制器。',
    solution: '定义被控对象的传递函数。使用pid函数创建PID控制器。构建闭环控制系统。使用step函数仿真系统的阶跃响应。使用stepinfo函数提取性能指标，包括上升时间、超调量、调节时间等。',
    code: `% 系统传递函数
num = [1];
den = [1 2 1];
sys = tf(num, den);

% PID控制器参数
Kp = 2;
Ki = 1;
Kd = 0.5;

% PID控制器
C = pid(Kp, Ki, Kd);

% 闭环系统
T = feedback(C*sys, 1);

% 阶跃响应
figure;
step(T);
title('PID控制系统阶跃响应');
grid on;

% 性能指标
info = stepinfo(T);

% 频率响应分析
figure;
bode(T);
title('PID控制系统频率响应');
grid on;

% 根轨迹分析
figure;
rlocus(C*sys);
title('PID控制系统根轨迹');
grid on;

% 输出性能指标
disp('=== PID控制器性能指标 ===');
disp(['比例系数 Kp: ', num2str(Kp)]);
disp(['积分系数 Ki: ', num2str(Ki)]);
disp(['微分系数 Kd: ', num2str(Kd)]);
disp(['上升时间: ', num2str(info.RiseTime), 's']);
disp(['超调量: ', num2str(info.Overshoot), '%']);
disp(['调节时间: ', num2str(info.SettlingTime), 's']);
disp(['稳态误差: ', num2str(info.SettlingMin)]);`,
    results: '显示阶跃响应曲线、频率响应波特图和根轨迹，并输出详细的性能指标',
    tags: ['控制系统', 'PID', '仿真', '根轨迹']
  },
  {
    id: 'case-4',
    title: '信号滤波',
    domain: 'signal-processing',
    difficulty: 'intermediate',
    description: '使用MATLAB实现数字滤波器对信号进行滤波',
    background: '信号滤波是信号处理的核心技术，用于去除噪声、提取有用信号。常用的滤波器包括低通、高通、带通等。本案例设计一个低通滤波器，对含噪正弦信号进行滤波。',
    solution: '生成含噪的正弦信号。使用butter函数设计巴特沃斯低通滤波器。使用filtfilt函数进行零相位滤波，避免相位失真。对比滤波前后的信号，评估滤波效果。',
    code: `% 生成含噪信号
fs = 1000;
t = 0:1/fs:1;
signal = sin(2*pi*50*t) + 0.5*sin(2*pi*120*t);
noise = 0.5*randn(size(t));
noisySignal = signal + noise;

% 设计低通滤波器
fc = 80;  % 截止频率
order = 4;
[b, a] = butter(order, fc/(fs/2), 'low');

% 滤波
filteredSignal = filtfilt(b, a, noisySignal);

% 计算信噪比
snrBefore = 20*log10(std(signal)/std(noise));
snrAfter = 20*log10(std(signal)/std(noisySignal - filteredSignal));

% 频谱分析
N = length(noisySignal);
f = (0:N-1)*(fs/N);
fftNoisy = fft(noisySignal);
fftFiltered = fft(filteredSignal);

% 绘制结果
figure;
subplot(3,1,1);
plot(t, signal, 'b-', 'LineWidth', 1.5);
hold on;
plot(t, noisySignal, 'r-', 'LineWidth', 0.5);
hold off;
title('原始信号与含噪信号');
xlabel('时间 (s)');
ylabel('幅值');
legend('原始信号', '含噪信号');
grid on;

subplot(3,1,2);
plot(t, filteredSignal, 'g-', 'LineWidth', 1.5);
hold on;
plot(t, signal, 'b--', 'LineWidth', 1);
hold off;
title('滤波后信号');
xlabel('时间 (s)');
ylabel('幅值');
legend('滤波信号', '原始信号');
grid on;

subplot(3,1,3);
plot(f(1:N/2), abs(fftNoisy(1:N/2)), 'r-', 'LineWidth', 1);
hold on;
plot(f(1:N/2), abs(fftFiltered(1:N/2)), 'g-', 'LineWidth', 1.5);
hold off;
title('频谱分析');
xlabel('频率 (Hz)');
ylabel('幅值');
legend('含噪信号', '滤波信号');
grid on;

% 输出结果
disp('=== 信号滤波结果 ===');
disp(['滤波前信噪比: ', num2str(snrBefore), ' dB']);
disp(['滤波后信噪比: ', num2str(snrAfter), ' dB']);
disp(['信噪比改善: ', num2str(snrAfter - snrBefore), ' dB']);
disp(['截止频率: ', num2str(fc), ' Hz']);
disp(['滤波器阶数: ', num2str(order)]);`,
    results: '显示原始信号、含噪信号、滤波后信号的时域图和频域频谱图，并输出信噪比改善情况',
    tags: ['信号处理', '滤波', '数字信号', '频谱分析']
  },
  {
    id: 'case-5',
    title: '线性回归分析',
    domain: 'machine-learning',
    difficulty: 'beginner',
    description: '使用MATLAB实现线性回归分析',
    background: '线性回归是机器学习中最基础的算法，用于建模变量之间的线性关系。本案例使用最小二乘法拟合数据，并评估模型的拟合优度。',
    solution: '生成带有噪声的线性数据。构建设计矩阵，使用反斜杠运算符求解最小二乘问题。计算预测值和R平方统计量。绘制数据点、回归线和真实线，直观展示拟合效果。',
    code: `% 生成数据
x = linspace(0, 10, 100)';
y_true = 2*x + 3;
y = y_true + randn(100, 1)*2;

% 线性回归
X = [ones(100, 1), x];
beta = X \\ y;
y_pred = X * beta;

% 计算R平方
SST = sum((y - mean(y)).^2);
SSE = sum((y - y_pred).^2);
R2 = 1 - SSE/SST;

% 计算残差
residuals = y - y_pred;

% 绘制结果
figure;
subplot(2,2,1);
scatter(x, y, 'filled', 'MarkerFaceAlpha', 0.5);
hold on;
plot(x, y_pred, 'r-', 'LineWidth', 2);
plot(x, y_true, 'b--', 'LineWidth', 2);
hold off;
legend('数据点', '回归线', '真实线');
xlabel('x');
ylabel('y');
title(['线性回归 (R² = ', num2str(R2, '%.4f'), ')']);
grid on;

subplot(2,2,2);
histogram(residuals, 20, 'FaceColor', [0.8, 0.4, 0.2]);
title('残差分布');
xlabel('残差');
ylabel('频数');
grid on;

subplot(2,2,3);
plot(x, residuals, 'o-', 'LineWidth', 1);
hold on;
plot([0, 10], [0, 0], 'r--', 'LineWidth', 1);
hold off;
title('残差图');
xlabel('x');
ylabel('残差');
grid on;

subplot(2,2,4);
qqplot(residuals);
title('Q-Q图');
grid on;

% 输出回归结果
disp('=== 线性回归分析结果 ===');
disp(['斜率: ', num2str(beta(2), '%.4f')]);
disp(['截距: ', num2str(beta(1), '%.4f')]);
disp(['R平方: ', num2str(R2, '%.4f')]);
disp(['均方误差 MSE: ', num2str(SSE/100, '%.4f')]);
disp(['残差标准差: ', num2str(std(residuals), '%.4f')]);`,
    results: '显示数据点、回归线、真实线、残差分布、残差图和Q-Q图，并输出回归参数和拟合优度',
    tags: ['机器学习', '线性回归', '最小二乘法', '统计分析']
  },
  {
    id: 'case-6',
    title: '数值积分',
    domain: 'scientific',
    difficulty: 'beginner',
    description: '使用MATLAB进行数值积分计算',
    background: '数值积分是科学计算中的重要工具，用于计算定积分、微分方程求解等。本案例使用梯形法和辛普森法计算定积分，并与精确解比较。',
    solution: '定义被积函数。使用梯形法（trapz）和辛普森法（integral）计算定积分。绘制函数图像和积分区域。比较不同方法的精度和计算效率。',
    code: `% 定义被积函数
f = @(x) x.^2;

% 精确解
exact = integral(f, 0, 1);

% 数值积分 - 梯形法
n = 1000;
x = linspace(0, 1, n+1);
y = f(x);
trapz_result = trapz(x, y);

% 辛普森法
simpson_result = integral(f, 0, 1);

% 矩形法
rect_result = sum(y(1:end-1)) * (x(2) - x(1));

% 绘制函数和积分区域
figure;
x_plot = linspace(0, 1, 100);
y_plot = f(x_plot);
fill([0, x_plot, 1], [0, y_plot, 0], 'b', 'FaceAlpha', 0.3);
hold on;
plot(x_plot, y_plot, 'r-', 'LineWidth', 2);
hold off;
xlabel('x');
ylabel('f(x)');
title('函数 f(x) = x² 及其积分区域');
grid on;

% 绘制误差分析
figure;
methods = {'矩形法', '梯形法', '辛普森法', '精确解'};
results = [rect_result, trapz_result, simpson_result, exact];
errors = abs(results - exact) ./ exact * 100;

bar(errors);
set(gca, 'XTickLabel', methods);
ylabel('相对误差 (%)');
title('不同积分方法的误差比较');
grid on;

% 输出结果
disp('=== 数值积分结果 ===');
disp(['精确解: ', num2str(exact, '%.10f')]);
disp(['矩形法: ', num2str(rect_result, '%.10f'), ' (误差: ', num2str(abs(rect_result-exact)/exact*100, '%.6f'), '%)']);
disp(['梯形法: ', num2str(trapz_result, '%.10f'), ' (误差: ', num2str(abs(trapz_result-exact)/exact*100, '%.6f'), '%)']);
disp(['辛普森法: ', num2str(simpson_result, '%.10f'), ' (误差: ', num2str(abs(simpson_result-exact)/exact*100, '%.6f'), '%)']);
disp(['采样点数: ', num2str(n)]);`,
    results: '显示函数图像和积分区域，绘制不同积分方法的误差比较图，并输出详细的计算结果和误差分析',
    tags: ['科学计算', '数值积分', '数学', '误差分析']
  }
];

export const exercises: Exercise[] = [
  {
    id: 'ex-1',
    type: 'multiple-choice',
    question: 'MATLAB中用于定义变量的正确语法是？',
    options: [
      'var x = 10;',
      'x = 10;',
      'let x = 10;',
      'int x = 10;'
    ],
    correctAnswer: 'x = 10;',
    explanation: 'MATLAB使用赋值语句定义变量，不需要声明类型。变量名直接赋值即可创建。',
    difficulty: 'easy'
  },
  {
    id: 'ex-2',
    type: 'multiple-choice',
    question: '以下哪个函数用于创建一个3x3的单位矩阵？',
    options: [
      'zeros(3)',
      'ones(3)',
      'eye(3)',
      'rand(3)'
    ],
    correctAnswer: 'eye(3)',
    explanation: 'eye(n)函数用于创建n×n的单位矩阵，对角线元素为1，其余为0。',
    difficulty: 'easy'
  },
  {
    id: 'ex-3',
    type: 'fill-blank',
    question: '在MATLAB中，使用______函数可以计算矩阵的行列式。',
    correctAnswer: 'det',
    explanation: 'det(A)函数用于计算矩阵A的行列式值。',
    difficulty: 'easy'
  },
  {
    id: 'ex-4',
    type: 'programming',
    question: '编写一个函数，计算给定数字的阶乘。',
    correctAnswer: 'function result = factorial(n)\n    if n <= 1\n        result = 1;\n    else\n        result = n * factorial(n-1);\n    end\nend',
    explanation: '使用递归方法计算阶乘，注意基准情况n<=1时返回1。',
    difficulty: 'medium',
    testCases: [
      { input: 5, expectedOutput: 120, description: '5的阶乘' },
      { input: 0, expectedOutput: 1, description: '0的阶乘' },
      { input: 1, expectedOutput: 1, description: '1的阶乘' }
    ]
  },
  {
    id: 'ex-5',
    type: 'programming',
    question: '编写一个函数，判断一个数是否为素数。',
    correctAnswer: 'function isPrime = checkPrime(n)\n    if n < 2\n        isPrime = false;\n        return;\n    end\n    for i = 2:sqrt(n)\n        if mod(n, i) == 0\n            isPrime = false;\n            return;\n        end\n    end\n    isPrime = true;\nend',
    explanation: '检查从2到√n的所有数，如果能整除则不是素数。注意边界条件n<2。',
    difficulty: 'hard',
    testCases: [
      { input: 7, expectedOutput: true, description: '7是素数' },
      { input: 4, expectedOutput: false, description: '4不是素数' },
      { input: 2, expectedOutput: true, description: '2是素数' }
    ]
  },
  {
    id: 'ex-6',
    type: 'multiple-choice',
    question: 'MATLAB中用于绘制二维折线图的函数是？',
    options: [
      'bar()',
      'plot()',
      'scatter()',
      'hist()'
    ],
    correctAnswer: 'plot()',
    explanation: 'plot()函数用于绘制二维折线图，是MATLAB中最常用的绘图函数。',
    difficulty: 'easy'
  },
  {
    id: 'ex-7',
    type: 'programming',
    question: '编写一个函数，计算给定矩阵的转置。',
    correctAnswer: 'function B = transposeMatrix(A)\n    B = A\';\nend',
    explanation: 'MATLAB中使用单引号(\')运算符或transpose()函数进行矩阵转置。',
    difficulty: 'easy',
    testCases: [
      { 
        input: [[1, 2, 3], [4, 5, 6]], 
        expectedOutput: [[1, 4], [2, 5], [3, 6]], 
        description: '2x3矩阵转置' 
      }
    ]
  },
  {
    id: 'ex-8',
    type: 'fill-blank',
    question: '在MATLAB中，使用______函数可以将数据保存到.mat文件中。',
    correctAnswer: 'save',
    explanation: 'save命令用于将工作空间变量保存到.mat文件，load命令用于加载。',
    difficulty: 'easy'
  },
  {
    id: 'ex-9',
    type: 'multiple-choice',
    question: 'MATLAB中矩阵乘法的运算符是？',
    options: [
      '.*',
      '*',
      './',
      '/'
    ],
    correctAnswer: '*',
    explanation: '*是矩阵乘法运算符，.*是元素乘法运算符。注意区分两者。',
    difficulty: 'easy'
  },
  {
    id: 'ex-10',
    type: 'programming',
    question: '编写一个函数，计算斐波那契数列的第n项。',
    correctAnswer: 'function result = fibonacci(n)\n    if n <= 2\n        result = 1;\n    else\n        result = fibonacci(n-1) + fibonacci(n-2);\n    end\nend',
    explanation: '斐波那契数列的定义是F(n)=F(n-1)+F(n-2)，前两项都是1。使用递归实现。',
    difficulty: 'medium',
    testCases: [
      { input: 1, expectedOutput: 1, description: '第1项' },
      { input: 5, expectedOutput: 5, description: '第5项' },
      { input: 10, expectedOutput: 55, description: '第10项' }
    ]
  },
  {
    id: 'ex-11',
    type: 'multiple-choice',
    question: 'MATLAB中用于创建等间隔向量的函数是？',
    options: [
      'range()',
      'arange()',
      'linspace()',
      'space()'
    ],
    correctAnswer: 'linspace()',
    explanation: 'linspace(a,b,n)创建从a到b的n个等间隔点，是MATLAB中常用的向量创建函数。',
    difficulty: 'easy'
  },
  {
    id: 'ex-12',
    type: 'fill-blank',
    question: '在MATLAB中，______运算符用于元素级别的乘法。',
    correctAnswer: '.*',
    explanation: '.*是元素乘法运算符，对应元素相乘。*是矩阵乘法运算符。',
    difficulty: 'easy'
  },
  {
    id: 'ex-13',
    type: 'programming',
    question: '编写一个函数，计算向量的欧几里得范数（长度）。',
    correctAnswer: 'function result = vectorNorm(v)\n    result = sqrt(sum(v.^2));\nend',
    explanation: '向量的欧几里得范数是各元素平方和的平方根，即sqrt(sum(v.^2))。',
    difficulty: 'medium',
    testCases: [
      { input: [3, 4], expectedOutput: 5, description: '向量[3,4]的范数' },
      { input: [1, 1, 1], expectedOutput: 1.7321, description: '向量[1,1,1]的范数' }
    ]
  },
  {
    id: 'ex-14',
    type: 'multiple-choice',
    question: 'MATLAB中if语句必须以什么关键字结束？',
    options: [
      'endif',
      'end',
      'done',
      'finish'
    ],
    correctAnswer: 'end',
    explanation: 'MATLAB中if语句必须以end结束，这是MATLAB语法的重要特点。',
    difficulty: 'easy'
  },
  {
    id: 'ex-15',
    type: 'programming',
    question: '编写一个函数，判断一个数是否为偶数。',
    correctAnswer: 'function isEven = checkEven(n)\n    isEven = mod(n, 2) == 0;\nend',
    explanation: '使用mod函数计算余数，如果除以2余数为0则为偶数。',
    difficulty: 'easy',
    testCases: [
      { input: 4, expectedOutput: true, description: '4是偶数' },
      { input: 7, expectedOutput: false, description: '7不是偶数' }
    ]
  }
];
