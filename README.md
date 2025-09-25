# Claude CI

一个类似 Claude Code 的命令行界面工具，具有自适应输入框功能。

## 特性

- 🎨 使用 [Ink](https://github.com/vadimdemedes/ink) 构建的现代化 CLI 界面
- 📦 基于 React 组件的 UI 构建
- 🔄 实时响应用户输入
- 📝 支持多行文本输入和自动换行
- 🌏 完美支持中文字符显示
- ⌨️ 丰富的键盘快捷键支持
- 🎯 内置命令系统（/help, /status, /exit）

## 安装

```bash
# 克隆项目
git clone <repository-url>
cd claude-ci

# 安装依赖
npm install
```

## 使用

### 开发模式

```bash
npm run dev
```

### 构建项目

```bash
npm run build
```

### 运行构建后的项目

```bash
npm start
```

## 可用命令

- `/help` - 显示帮助信息
- `/status` - 显示当前系统状态
- `/exit` - 退出程序
- `Ctrl+C` - 快速退出

## 技术栈

- **TypeScript** - 类型安全的 JavaScript
- **React** - 用于构建用户界面
- **Ink** - React for CLI 应用
- **Node.js** - JavaScript 运行时
- **tsx** - TypeScript 执行器

## 项目结构

```
claude-ci/
├── src/
│   ├── index.tsx          # 主应用入口
│   └── simple.ts          # 简单示例
├── dist/                  # 构建输出目录
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript 配置
└── README.md              # 项目说明
```

## 开发

### 监听模式

```bash
npm run watch
```

### 代码规范

项目使用 TypeScript 严格模式，确保代码质量和类型安全。

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License