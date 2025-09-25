import React, { useState } from 'react';
import { Box, Text, render, useApp, useInput } from 'ink';

interface Message {
  type: 'user' | 'system';
  content: string;
}

const ClaudeCLI: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const { exit } = useApp();
  const maxWidth = 100;

  // 处理用户输入
  useInput((input: string, key: any) => {
    if (key.ctrl && key.name === 'c') {
      exit();
    } else if (key.name === 'return') {
      handleSubmit();
    } else if (key.name === 'backspace' || key.name === 'delete') {
      setInput(prev => prev.slice(0, -1));
    } else if (input && input.length === 1 && input.charCodeAt(0) >= 32) {
      setInput(prev => prev + input);
    }
  });

  const handleSubmit = () => {
    if (input.trim()) {
      const userMessage: Message = { type: 'user', content: input };
      setMessages(prev => [...prev, userMessage]);
      
      // 处理特殊命令
      if (input.trim() === '/help') {
        const helpMessage: Message = {
          type: 'system',
          content: '可用命令:\n  /help   - 显示帮助信息\n  /status - 显示当前状态\n  /exit   - 退出程序\n  其他任何文本 - 作为普通输入处理'
        };
        setMessages(prev => [...prev, helpMessage]);
      } else if (input.trim() === '/status') {
        const statusMessage: Message = {
          type: 'system',
          content: `当前状态:\n  工作目录: ${process.cwd()}\n  Node.js 版本: ${process.version}\n  平台: ${process.platform}`
        };
        setMessages(prev => [...prev, statusMessage]);
      } else if (input.trim() === '/exit') {
        exit();
      } else {
        const responseMessage: Message = {
          type: 'system',
          content: `✓ 您输入了: ${input}`
        };
        setMessages(prev => [...prev, responseMessage]);
      }
      
      setInput('');
    }
  };

  // 计算字符串的显示宽度（中文字符占2个宽度）
  const getDisplayWidth = (str: string): number => {
    let width = 0;
    for (const char of str) {
      // 中文字符、全角字符等占2个宽度
      if (char.match(/[\u4e00-\u9fff\uff00-\uffef]/)) {
        width += 2;
      } else {
        width += 1;
      }
    }
    return width;
  };

  // 文本换行处理
  const wrapText = (text: string, maxWidth: number): string[] => {
    if (!text) return [''];
    
    const lines: string[] = [];
    let currentLine = '';
    // 计算实际可用的内容宽度：总宽度 - 左右边框(2) - 前缀空间(3) - 右侧空格(1)
    const contentWidth = maxWidth - 6;
    
    for (const char of text) {
      const charWidth = getDisplayWidth(char);
      const currentLineWidth = getDisplayWidth(currentLine);
      
      // 检查添加当前字符后是否会超出宽度
      if (currentLineWidth + charWidth <= contentWidth) {
        currentLine += char;
      } else {
        // 当前行已满，开始新行
        if (currentLine) {
          lines.push(currentLine);
        }
        currentLine = char;
      }
    }
    
    // 添加最后一行
    if (currentLine) {
      lines.push(currentLine);
    }
    
    return lines.length > 0 ? lines : [''];
  };

  const renderWelcome = () => {
    const cwd = process.cwd();
    const cwdDisplay = cwd.length > 48 ? '...' + cwd.slice(-45) : cwd;
    
    return (
      <Box borderStyle="round" borderColor="cyan" width={64} paddingX={1}>
        <Box flexDirection="column">
          <Text color="cyan" bold>✻ Welcome to Claude Code!</Text>
          <Text> </Text>
          <Text color="cyan">  /help for help, /status for your current setup</Text>
          <Text> </Text>
          <Text color="cyan">  cwd: {cwdDisplay}</Text>
          <Text> </Text>
          <Text color="cyan">  ──────────────────────────────────────────────────────────</Text>
          <Text> </Text>
          <Text color="cyan">  Overrides (via env):</Text>
          <Text> </Text>
          <Text color="cyan">  • API Base URL: `https://open.bigmodel.cn/api/anthropic`</Text>
        </Box>
      </Box>
    );
  };

  const renderInputBox = () => {
    const lines = wrapText(input, maxWidth);
    
    return (
      <Box borderStyle="round" width={maxWidth} paddingX={1}>
        <Box flexDirection="column" width="100%">
          {lines.length === 0 || (lines.length === 1 && lines[0] === '') ? (
            <Text color="gray">{'>'} Try "fix typecheck errors"</Text>
          ) : (
            lines.map((line, index) => {
              const prefix = index === 0 ? '> ' : '  ';
              return (
                <Text key={index}>
                  {prefix}{line}
                </Text>
              );
            })
          )}
        </Box>
      </Box>
    );
  };

  const renderMessages = () => {
    return messages.map((message, index) => (
      <Box key={index} marginY={1}>
        {message.type === 'system' ? (
          <Text color="green">{message.content}</Text>
        ) : (
          <Text color="blue">User: {message.content}</Text>
        )}
      </Box>
    ));
  };

  return (
    <Box flexDirection="column" padding={1}>
      {renderWelcome()}
      <Box marginY={1}>
        <Text> </Text>
      </Box>
      {renderMessages()}
      {renderInputBox()}
      <Box marginTop={1}>
        <Text color="gray">按 Ctrl+C 退出程序</Text>
      </Box>
    </Box>
  );
};

// 启动 CLI
render(<ClaudeCLI />);