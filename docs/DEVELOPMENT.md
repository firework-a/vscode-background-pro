# 开发指南

> [English](./en/DEVELOPMENT.md) | 中文

## 项目结构

```
src/
├── commands/           # 命令处理
│   └── Commands.ts    # 命令注册和处理
├── core/              # 核心功能
│   ├── BackgroundManager.ts  # 背景管理
│   ├── ConfigManager.ts      # 配置管理
│   └── PatchGenerator.ts     # 补丁生成
├── ui/                # 用户界面
│   └── StatusBarManager.ts   # 状态栏管理
└── extension.ts       # 扩展入口
```

## 核心模块

**BackgroundManager** - 负责背景的生命周期管理：初始化和刷新背景、应用和移除 CSS 补丁、管理自动轮换定时器。

**ConfigManager** - 管理扩展配置：读取和更新 VS Code 设置、提供配置访问接口、处理配置变更事件。

**PatchGenerator** - 生成注入到 VS Code 的 CSS/JS 补丁：根据配置生成样式规则、处理多区域背景、支持图片效果和滤镜。

**StatusBarManager** - 管理状态栏显示：显示扩展启用状态、提供快速操作入口。

## 开发流程

```bash
# 安装依赖
pnpm install

# 启动监听模式
pnpm run watch

# 构建
pnpm run build

# 打包
pnpm run package
```

## 调试

1. 在 VS Code 中打开项目
2. 按 F5 启动扩展开发宿主
3. 在新窗口中测试扩展

## 代码规范

- 使用 TypeScript 严格模式
- 遵循 Oxlint 规则
- 使用 Oxfmt 格式化代码