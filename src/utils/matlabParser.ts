export const matlabParser = (code: string): { valid: boolean; errors: string[]; output?: string } => {
  const errors: string[] = [];
  const lines = code.split('\n');
  
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    
    if (trimmed.startsWith('function') && !trimmed.includes('function')) {
      errors.push(`第 ${index + 1} 行: 函数定义语法错误`);
    }
    
    if (trimmed.includes('for ') && !trimmed.includes('end')) {
      const hasEnd = lines.slice(index + 1).some(l => l.trim() === 'end');
      if (!hasEnd) {
        errors.push(`第 ${index + 1} 行: for循环缺少end语句`);
      }
    }
    
    if (trimmed.includes('if ') && !trimmed.includes('end')) {
      const hasEnd = lines.slice(index + 1).some(l => l.trim() === 'end');
      if (!hasEnd) {
        errors.push(`第 ${index + 1} 行: if语句缺少end语句`);
      }
    }
    
    if (trimmed.includes('while ') && !trimmed.includes('end')) {
      const hasEnd = lines.slice(index + 1).some(l => l.trim() === 'end');
      if (!hasEnd) {
        errors.push(`第 ${index + 1} 行: while循环缺少end语句`);
      }
    }
  });

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, errors: [] };
};

export const executeMatlabCode = (code: string): { success: boolean; output?: string; error?: string } => {
  const parseResult = matlabParser(code);
  
  if (!parseResult.valid) {
    return { 
      success: false, 
      error: parseResult.errors.join('\n') 
    };
  }

  try {
    let output = '';
    const lines = code.split('\n');
    const variables: Record<string, any> = {};

    for (const line of lines) {
      const trimmed = line.trim();
      
      if (trimmed.startsWith('%') || trimmed === '') continue;
      
      if (trimmed.includes('=')) {
        const [varName, expr] = trimmed.split('=').map(s => s.trim());
        
        if (trimmed.includes('[') && trimmed.includes(']')) {
          const matrixMatch = expr.match(/\[(.*?)\]/);
          if (matrixMatch) {
            const elements = matrixMatch[1].split(',').map(s => parseFloat(s.trim()));
            variables[varName] = elements;
          }
        } else if (trimmed.includes(';')) {
          const value = eval(expr.replace(';', ''));
          variables[varName] = value;
        } else {
          const value = eval(expr);
          variables[varName] = value;
        }
      } else if (trimmed.startsWith('disp(')) {
        const match = trimmed.match(/disp\((.*?)\)/);
        if (match) {
          const arg = match[1].replace(/['"]/g, '');
          if (variables[arg] !== undefined) {
            output += `${variables[arg]}\n`;
          } else {
            output += `${arg}\n`;
          }
        }
      } else if (trimmed.startsWith('fprintf(')) {
        const match = trimmed.match(/fprintf\((.*?)\)/);
        if (match) {
          output += match[1].replace(/['"]/g, '').replace(/\\n/g, '\n') + '\n';
        }
      }
    }

    return { success: true, output: output || '代码执行成功' };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : '执行错误' 
    };
  }
};

export const formatCode = (code: string): string => {
  return code
    .split('\n')
    .map(line => {
      const trimmed = line.trim();
      if (trimmed.startsWith('function') || trimmed.startsWith('if') || 
          trimmed.startsWith('for') || trimmed.startsWith('while') ||
          trimmed.startsWith('classdef')) {
        return trimmed;
      }
      return trimmed;
    })
    .join('\n');
};
