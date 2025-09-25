import * as readline from 'readline';

import chalk from 'chalk';

class SimpleCLI {
  private rl: readline.Interface;
  private maxWidth: number = 94;

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  private wrapText(text: string, maxWidth: number): string[] {
    if (!text) return [''];
    
    const lines: string[] = [];
    let currentLine = '';
    
    for (const char of text) {
      if (currentLine.length < maxWidth - 6) { // 为边框和前缀留空间
        currentLine += char;
      } else {
        lines.push(currentLine);
        currentLine = char;
      }
    }
    
    if (currentLine) {
      lines.push(currentLine);
    }
    
    return lines.length > 0 ? lines : [''];
  }

  private drawInputBox(text: string): void {
    const lines = this.wrapText(text, this.maxWidth);
    const topBorder = '╭' + '─'.repeat(this.maxWidth - 2) + '╮';
    const bottomBorder = '╰' + '─'.repeat(this.maxWidth - 2) + '╯';
    
    console.log(topBorder);
    
    if (!text.trim()) {
      const promptText = '> Try "fix typecheck errors"';
      const padding = ' '.repeat(this.maxWidth - promptText.length - 3);
      console.log(`│ ${chalk.gray(promptText)}${padding}│`);
    } else {
      lines.forEach((line, index) => {
        const prefix = index === 0 ? '> ' : '  ';
        const content = prefix + line;
        const padding = ' '.repeat(this.maxWidth - content.length - 3);
        console.log(`│ ${content}${padding}│`);
      });
    }
    
    console.log(bottomBorder);
  }

  private showWelcome(): void {
    const cwd = process.cwd();
    const cwdDisplay = cwd.length > 48 ? '...' + cwd.slice(-45) : cwd;
    
    console.log(chalk.cyan('╭──────────────────────────────────────────────────────────────╮'));
    console.log(chalk.cyan('│ ✻ Welcome to Claude Code!                                    │'));
    console.log(chalk.cyan('│                                                              │'));
    console.log(chalk.cyan('│   /help for help, /status for your current setup             │'));
    console.log(chalk.cyan('│                                                              │'));
    console.log(chalk.cyan(`│   cwd: ${cwdDisplay.padEnd(48)} │`));
    console.log(chalk.cyan('│                                                              │'));
    console.log(chalk.cyan('│   ────────────────────────────────────────────────────────── │'));
    console.log(chalk.cyan('│                                                              │'));
    console.log(chalk.cyan('│   Overrides (via env):                                       │'));
    console.log(chalk.cyan('│                                                              │'));
    console.log(chalk.cyan('│   • API Base URL: `https://open.bigmodel.cn/api/anthropic`      │'));
    console.log(chalk.cyan('╰──────────────────────────────────────────────────────────────╯'));
    console.log('');
  }

  public async start(): Promise<void> {
    console.clear();
    this.showWelcome();
    
    while (true) {
      // 显示空输入框
      this.drawInputBox('');
      
      const input = await new Promise<string>((resolve) => {
        this.rl.question('', resolve);
      });
      
      // 清除上一个输入框
      process.stdout.write('\u001b[3A\u001b[J');
      
      // 显示带内容的输入框
      this.drawInputBox(input);
      
      if (input.trim() === '/exit') {
        break;
      } else if (input.trim() === '/help') {
        console.log(chalk.green('\n可用命令:'));
        console.log('  /help   - 显示帮助');
        console.log('  /status - 显示状态');
        console.log('  /exit   - 退出程序\n');
      } else if (input.trim() === '/status') {
        console.log(chalk.green('\n当前状态:'));
        console.log(`  工作目录: ${process.cwd()}`);
        console.log(`  Node.js: ${process.version}\n`);
      } else if (input.trim()) {
        console.log(chalk.green(`\n✓ 处理输入: ${input}\n`));
      }
    }
    
    this.rl.close();
  }
}

// 启动简化版 CLI
const cli = new SimpleCLI();
cli.start().catch(console.error);