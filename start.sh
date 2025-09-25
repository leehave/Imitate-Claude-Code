#!/bin/bash

# 安装依赖
echo "安装依赖..."
npm install

# 编译 TypeScript
echo "编译 TypeScript..."
npm run build

# 启动程序
echo "启动 Claude CI..."
npm start